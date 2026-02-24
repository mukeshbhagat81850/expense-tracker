let submitbtn = document.querySelector("#Expense-btn");
let expinp = document.querySelector("#Exp-name");
let amtinp = document.querySelector("#Amount");
let ul = document.querySelector("#expense-list");
let totalDisplay = document.querySelector("#total-amount");

let expenses = [];

submitbtn.addEventListener("click", function () {
  let expensename = expinp.value.trim();
  let amount = Number(amtinp.value);

  if (expensename === "" || amount <= 0) {
    alert("Please enter valid details");
    return;
  }

  let newexpense = {
    name: expensename,
    amount: amount
  };

  expenses.push(newexpense);
  renderExpenses();

  expinp.value = "";
  amtinp.value = "";
});

function renderExpenses() {
  let total = 0;
  ul.innerHTML = "";

  for (let i = 0; i < expenses.length; i++) {
    let li = document.createElement("li");

    let text = document.createElement("span");
    text.textContent = expenses[i].name + " - ₹" + expenses[i].amount;

    total += expenses[i].amount;

    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.classList.add("delete-btn");

    delBtn.addEventListener("click", function () {
      expenses.splice(i, 1);
      renderExpenses();
    });

    li.appendChild(text);
    li.appendChild(delBtn);
    ul.appendChild(li);
  }

  totalDisplay.textContent = "Total: ₹" + total;
}
