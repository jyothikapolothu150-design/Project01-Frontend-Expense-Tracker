let transactions =
JSON.parse(
localStorage.getItem("transactions")
) || [];
let editIndex = -1;

const transactionList =
document.getElementById(
"transaction-list"
);

function saveTransactions() {
localStorage.setItem(
"transactions",
JSON.stringify(transactions)
);
}

const button =
document.querySelector("button");

button.addEventListener(
"click",
addTransaction
);

function addTransaction() {
const amount =
document.querySelector(
'input[type="number"]'
).value;

const type =
document.getElementById(
"type"
).value;

const category =
document.getElementById(
"category"
).value;

const note =
document.querySelectorAll(
'input[type="text"]'
)[0].value;

if (
amount === ""
) {
alert(
"Please enter amount"
);
return;
}

const transaction = {
amount,
type,
category,
note,
};

if (editIndex === -1) {

  transactions.push(
    transaction
  );

} else {

  transactions[
    editIndex
  ] = transaction;

  editIndex = -1;

}
saveTransactions();

renderTransactions();

updateSummary();

updateCategorySummary();

document.querySelector(
'input[type="number"]'
).value = "";

document.querySelectorAll(
'input[type="text"]'
)[0].value = "";
}

function renderTransactions() {
transactionList.innerHTML = "";

transactions.forEach(
function (
transaction,
index
) {


  const div =
    document.createElement(
      "div"
    );

  div.innerHTML =
    "<strong>" +
    transaction.type +
    "</strong> - ₹" +
    transaction.amount +
    " - " +
    transaction.category +
    " - " +
    transaction.note +
    ' <button onclick="editTransaction(' +
index +
')">Edit</button>' +
' <button onclick="deleteTransaction(' +
index +
')">Delete</button>';

  transactionList.appendChild(
    div
  );
}


);
}

function deleteTransaction(
index
) {
transactions.splice(
index,
1
);

saveTransactions();

renderTransactions();

updateSummary();

updateCategorySummary();
}

function editTransaction(index) {

editIndex = index;

document.querySelector(
'input[type="number"]'
).value =
transactions[index].amount;

document.getElementById(
"type"
).value =
transactions[index].type;

document.getElementById(
"category"
).value =
transactions[index].category;

document.querySelector(
'input[type="text"]'
).value =
transactions[index].note;

}


function updateSummary() {

let income = 0;
let expense = 0;

transactions.forEach(
function (
transaction
) {


  if (
    transaction.type ===
    "Income"
  ) {

    income += Number(
      transaction.amount
    );

  } else {

    expense += Number(
      transaction.amount
    );

  }

}


);

const balance =
income - expense;

document.getElementById(
"balance"
).textContent =
"₹" + balance;

document.getElementById(
"income"
).textContent =
"₹" + income;

document.getElementById(
"expense"
).textContent =
"₹" + expense;
}

function updateCategorySummary() {

const categorySummary =
document.getElementById(
"category-summary"
);

categorySummary.innerHTML =
"";

const categoryTotals =
{};

transactions.forEach(
function (
transaction
) {


  if (
    transaction.type ===
    "Expense"
  ) {

    if (
      categoryTotals[
        transaction.category
      ]
    ) {

      categoryTotals[
        transaction.category
      ] += Number(
        transaction.amount
      );

    } else {

      categoryTotals[
        transaction.category
      ] = Number(
        transaction.amount
      );

    }

  }

}


);

for (
let category
in categoryTotals
) {

const div =
  document.createElement(
    "div"
  );

div.textContent =
  category +
  " : ₹" +
  categoryTotals[
    category
  ];

categorySummary.appendChild(
  div
);


}
}

renderTransactions();

updateSummary();

updateCategorySummary();
