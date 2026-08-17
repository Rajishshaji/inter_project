let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function addExpense() {

    const name = document.getElementById("expenseName").value.trim();
    const category = document.getElementById("category").value;
    const amount = document.getElementById("amount").value;
    const date = document.getElementById("date").value;

    if (name === "" || category === "" || amount === "" || date === "") {
        alert("Please fill all the fields.");
        return;
    }

    if (Number(amount) <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    const expense = {
        name: name,
        category: category,
        amount: Number(amount),
        date: date
    };

    expenses.push(expense);

    saveExpenses();
    displayExpenses();
    clearForm();
}

function displayExpenses() {

    const expenseList = document.getElementById("expenseList");
    const emptyMessage = document.getElementById("emptyMessage");

    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    expenses.forEach((expense, index) => {

        const card = document.createElement("div");
        card.className = "expense-card";

        card.innerHTML = `
            <div class="expense-info">
                <h3>${expense.name}</h3>
                <p>Category: ${expense.category}</p>
                <p>Date: ${expense.date}</p>
            </div>

            <div class="expense-amount">
                ₹${expense.amount.toFixed(2)}
            </div>

            <div class="buttons">
                <button class="edit-btn" onclick="editExpense(${index})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteExpense(${index})">
                    Delete
                </button>
            </div>
        `;

        expenseList.appendChild(card);
    });

    updateSummary();
}

function updateSummary() {

    let total = 0;

    expenses.forEach(expense => {
        total += expense.amount;
    });

    document.getElementById("totalAmount").textContent =
        "₹" + total.toFixed(2);

    document.getElementById("totalCount").textContent =
        expenses.length;
}

function editExpense(index) {

    const newName = prompt(
        "Enter expense name:",
        expenses[index].name
    );

    if (newName === null || newName.trim() === "") {
        return;
    }

    const newAmount = prompt(
        "Enter amount:",
        expenses[index].amount
    );

    if (newAmount === null || Number(newAmount) <= 0) {
        alert("Invalid amount.");
        return;
    }

    expenses[index].name = newName.trim();
    expenses[index].amount = Number(newAmount);

    saveExpenses();
    displayExpenses();
}

function deleteExpense(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this expense?"
    );

    if (confirmDelete) {
        expenses.splice(index, 1);

        saveExpenses();
        displayExpenses();
    }
}

function clearForm() {

    document.getElementById("expenseName").value = "";
    document.getElementById("category").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("date").value = "";
}

displayExpenses();