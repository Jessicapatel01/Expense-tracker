let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
displayExpenses();

function addExpense() {
    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;
    let description = document.getElementById("description").value;
    let date = document.getElementById("date").value;

    if (!amount || !date) {
        alert("Amount and Date are required!");
        return;
    }

    let expense = { amount: Number(amount), category, description, date };

    expenses.push(expense);
    localStorage.setItem("expenses", JSON.stringify(expenses));

    displayExpenses();

    document.getElementById("amount").value = "";
    document.getElementById("description").value = "";
    document.getElementById("date").value = "";
}

function deleteExpense(index) {
    expenses.splice(index, 1); // remove the item
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses();
}

function displayExpenses() {
    let tbody = document.querySelector("#expenseTable tbody");
    tbody.innerHTML = "";

    let total = 0;

    expenses.forEach((exp, index) => {
        total += exp.amount;

        let row = `
            <tr>
                <td>₹${exp.amount}</td>
                <td>${exp.category}</td>
                <td>${exp.description}</td>
                <td>${exp.date}</td>
                <td>
                    <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
                </td>
            </tr>
        `;

        tbody.innerHTML += row;
    });

    document.getElementById("totalAmount").innerText = total;
}