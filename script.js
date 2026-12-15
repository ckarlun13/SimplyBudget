let budget = 0;
let expenses = [];
let selectedCategory = "All";
const categories = ["Bills", "Food", "Gas", "Miscellaneous", "Savings/Investments", "Debt"];
function money(amount) {
    return "$" + amount.toFixed(2);
}

// Set the monthly budget
document.getElementById("budgetForm").addEventListener("submit", function(event) {
    event.preventDefault();
    budget = Number(document.getElementById("budget").value);
    updateBudget();
});

// Add an expense to the list
document.getElementById("expenseForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    if (budget <= 0) {
        alert("Please set a monthly budget first.");
        return;
    }
    if (name === "" || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter a valid expense.");
        return;
    }
    expenses.push({name: name, amount: amount, category: category});
    selectedCategory = "All";
    this.reset();
    updateBudget();
});

// Calculate totals and update the progress bar
function updateBudget() {
    let spent = 0;
    for (const expense of expenses) {
        spent += expense.amount;
    }
    const remaining = budget - spent;
    let percent = 0;
    if (budget > 0) {
        percent = spent / budget * 100;
    }
    document.getElementById("budgetTotal").textContent = money(budget);
    document.getElementById("spent").textContent = money(spent);
    document.getElementById("remaining").textContent = money(remaining);
    document.getElementById("percent").textContent = "Budget used: " + percent.toFixed(1) + "%";
    document.getElementById("progress").value = Math.min(percent, 100);
    if (remaining < 0) {
        document.getElementById("status").textContent = "You are over your budget.";
    } else {
        document.getElementById("status").textContent = "";
    }
    showExpenses();
    showCategoryTotals();
}

// Display expenses and filter buttons
function showExpenses() {
    const history = document.getElementById("history");
    history.textContent = "";
    for (const expense of expenses) {
        if (selectedCategory === "All" || expense.category === selectedCategory) {
            const item = document.createElement("li");
            const details = document.createElement("span");
            details.textContent = expense.name;
            const category = document.createElement("small");
            category.textContent = expense.category;
            details.appendChild(category);
            const amount = document.createElement("span");
            amount.textContent = money(expense.amount);
            item.appendChild(details);
            item.appendChild(amount);
            history.appendChild(item);
        }
    }
    if (history.children.length === 0) {
        const item = document.createElement("li");
        item.textContent = "No expenses to display.";
        history.appendChild(item);
    }
    for (const button of document.querySelectorAll("#filters button")) {
        button.setAttribute("aria-pressed", button.textContent === selectedCategory);
    }
}
const filterCategories = ["All"].concat(categories);
for (const category of filterCategories) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = category;
    button.addEventListener("click", function() {
        selectedCategory = category;
        showExpenses();
    });
    document.getElementById("filters").appendChild(button);
}

// Calculate spending in each category
function showCategoryTotals() {
    const totals = document.getElementById("categoryTotals");
    totals.textContent = "";
    for (const category of categories) {
        let total = 0;
        for (const expense of expenses) {
            if (expense.category === category) {
                total += expense.amount;
            }
        }
        const box = document.createElement("div");
        box.textContent = category;
        const value = document.createElement("strong");
        value.textContent = money(total);
        box.appendChild(value);
        totals.appendChild(box);
    }
}

// Reset the budget for a new month
document.getElementById("reset").addEventListener("click", function() {
    if (confirm("Start a new month? This will clear your budget and expenses.")) {
        budget = 0;
        expenses = [];
        selectedCategory = "All";
        document.getElementById("budgetForm").reset();
        document.getElementById("expenseForm").reset();
        updateBudget();
    }
});
updateBudget();
