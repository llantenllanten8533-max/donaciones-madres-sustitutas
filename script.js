// Selección de elementos del DOM
const form = document.getElementById('finance-form');
const transactionList = document.getElementById('transaction-list');
const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');
const netBalanceEl = document.getElementById('net-balance');

// Cargar datos guardados o iniciar con lista vacía
let transactions = JSON.parse(localStorage.getItem('restaurant_data')) || [];

// Función para actualizar los totales del tablero
function updateTotals() {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((acc, t) => acc + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0);

    const balance = income - expense;

    totalIncomeEl.innerText = `$${income.toLocaleString()}`;
    totalExpenseEl.innerText = `$${expense.toLocaleString()}`;
    netBalanceEl.innerText = `$${balance.toLocaleString()}`;
    
    // Cambiar color del balance si es negativo
    netBalanceEl.style.color = balance < 0 ? '#e74c3c' : '#2c3e50';
}

// Función para mostrar la lista en pantalla
function renderTransactions() {
    transactionList.innerHTML = '';

    transactions.forEach((t, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${t.description}</td>
            <td>$${t.amount.toLocaleString()}</td>
            <td style="color: ${t.type === 'income' ? '#27ae60' : '#e74c3c'}; font-weight: bold">
                ${t.type === 'income' ? 'Ingreso' : 'Gasto'}
            </td>
            <td><button class="btn-delete" onclick="deleteTransaction(${index})">Borrar</button></td>
        `;
        transactionList.appendChild(row);
    });

    updateTotals();
    localStorage.setItem('restaurant_data', JSON.stringify(transactions));
}

// Evento para agregar registro
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const desc = document.getElementById('description').value;
    const val = parseFloat(document.getElementById('amount').value);
    const type = document.getElementById('type').value;

    if (desc && val) {
        transactions.push({ description: desc, amount: val, type: type });
        renderTransactions();
        form.reset();
    }
});

// Función para borrar registros
window.deleteTransaction = function(index) {
    if(confirm('¿Seguro que quieres eliminar este registro?')) {
        transactions.splice(index, 1);
        renderTransactions();
    }
}

// Iniciar aplicación
renderTransactions();