function ExpenseItem({ expense, onDelete }) {
  return (
    <li className="expense-item">
      <div className="expense-info">
        <span className="expense-title">{expense.title}</span>
        <span className="expense-date">{new Date(expense.date).toLocaleDateString()}</span>
      </div>
      <span className="expense-amount">₹{expense.amount}</span>
      <button onClick={() => onDelete(expense.id)} className="btn-delete" aria-label="Delete">
        &times;
      </button>
    </li>
  );
}

export default ExpenseItem;
