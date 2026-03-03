let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const form = document.getElementById("expenseForm");
const table = document.getElementById("expenseTable");
const totalDisplay = document.getElementById("total");

function saveData() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function calculateTotal() {
    let total = 0;
    expenses.forEach(exp => {
        total += parseFloat(exp.amount);
    });
    totalDisplay.innerText = total.toFixed(2);
}

function displayExpenses() {
    table.innerHTML = "";

    expenses.forEach((expense, index) => {
        let row = `
            <tr>
                <td>${expense.date}</td>
                <td>${expense.time}</td>
                <td>${expense.category}</td>
                <td>₹ ${expense.amount}</td>
                <td>${expense.description}</td>
                <td>
                    <button class="btn btn-danger btn-sm"
                        onclick="deleteExpense(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
        table.innerHTML += row;
    });

    calculateTotal();
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    saveData();
    displayExpenses();
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const expense = {
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        category: document.getElementById("category").value,
        amount: document.getElementById("amount").value,
        description: document.getElementById("description").value
    };

    expenses.push(expense);

    saveData();
    displayExpenses();
    form.reset();
});

displayExpenses();