document.addEventListener('DOMContentLoaded', () => {
    const expenseForm = document.getElementById('expense-form');
    const amountInput = document.getElementById('amount');
    const descriptionInput = document.getElementById('description');
    const categorySelect = document.getElementById('category');
    const expenseList = document.getElementById('expense-list');
    const submitBtn = document.getElementById('submit-btn');
    const editIdInput = document.getElementById('edit-id');

    let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

    // Render initial expenses
    renderExpenses();

    expenseForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const amount = amountInput.value;
        const description = descriptionInput.value;
        const category = categorySelect.value;
        const editId = editIdInput.value;

        if (amount && description && category) {
            if (editId) {
                // Edit existing expense
                const index = expenses.findIndex(exp => exp.id == editId);
                if (index !== -1) {
                    expenses[index] = {
                        id: Number(editId),
                        amount: amount,
                        description: description,
                        category: category
                    };
                    editIdInput.value = '';
                    submitBtn.textContent = 'Add Expense';
                    submitBtn.classList.remove('btn-warning');
                    submitBtn.classList.add('btn-primary');
                }
            } else {
                // Add new expense
                const newExpense = {
                    id: Date.now(),
                    amount: amount,
                    description: description,
                    category: category
                };
                expenses.push(newExpense);
            }

            saveToLocalStorage();
            renderExpenses();
            expenseForm.reset();
        }
    });

    function renderExpenses() {
        expenseList.innerHTML = '';
        expenses.forEach(expense => {
            const li = document.createElement('li');
            li.className = 'list-group-item';
            
            // Text content
            const span = document.createElement('span');
            span.textContent = `${expense.amount} - ${expense.category} - ${expense.description}`;
            
            // Action buttons div
            const btnDiv = document.createElement('div');
            btnDiv.className = 'action-buttons';

            // Delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn btn-danger btn-sm';
            deleteBtn.textContent = 'Delete';
            deleteBtn.onclick = () => deleteExpense(expense.id);

            // Edit button
            const editBtn = document.createElement('button');
            editBtn.className = 'btn btn-warning btn-sm text-white';
            editBtn.textContent = 'Edit';
            editBtn.onclick = () => editExpense(expense.id);

            btnDiv.appendChild(editBtn);
            btnDiv.appendChild(deleteBtn);

            li.appendChild(span);
            li.appendChild(btnDiv);

            expenseList.appendChild(li);
        });
    }

    // Making these functions globally accessible for the onclick handlers
    window.deleteExpense = function(id) {
        expenses = expenses.filter(expense => expense.id !== id);
        saveToLocalStorage();
        renderExpenses();
    };

    window.editExpense = function(id) {
        const expense = expenses.find(exp => exp.id === id);
        if (expense) {
            amountInput.value = expense.amount;
            descriptionInput.value = expense.description;
            categorySelect.value = expense.category;
            editIdInput.value = expense.id;

            submitBtn.textContent = 'Update Expense';
            submitBtn.classList.remove('btn-primary');
            submitBtn.classList.add('btn-warning');
        }
    };

    function saveToLocalStorage() {
        localStorage.setItem('expenses', JSON.stringify(expenses));
    }
});
