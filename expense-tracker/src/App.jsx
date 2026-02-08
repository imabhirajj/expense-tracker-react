import { useState, useEffect, useRef } from "react";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import "./App.css";

function App() {

  const [expenses, setExpenses] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("all");

  const isFirstRender = useRef(true);

  function addExpenseHandler(expense) {
    setExpenses((prevExpenses) => [expense, ...prevExpenses]);
  }

  function deleteExpenseHandler(id) {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  }

  // 🔹 Load from localStorage (mount)
  useEffect(() => {
    const storedExpenses = localStorage.getItem("expenses");
    if (storedExpenses) {
      setExpenses(JSON.parse(storedExpenses));
    }
  }, []);

  // 🔹 Save to localStorage (after changes)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // 🔹 Total calculation
  const totalExpense = expenses.reduce((sum, expense) => {
    return sum + expense.amount;
  }, 0);

  // 🔹 FILTER LOGIC (derived data)
  const filteredExpenses =
    selectedMonth === "all"
      ? expenses
      : expenses.filter(
          (expense) =>
            new Date(expense.date).getMonth().toString() === selectedMonth
        );

  return (
    <div className="app-container">
      <h1 className="app-title">Expense Tracker</h1>

      <div className="total-expense-card">
        <h2>Total Expense</h2>
        <div className="total-amount">₹{totalExpense}</div>
      </div>

      {/* 🔽 FILTER DROPDOWN */}
      <div style={{ marginBottom: "15px" }}>
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          <option value="all">All Months</option>
          <option value="0">January</option>
          <option value="1">February</option>
          <option value="2">March</option>
          <option value="3">April</option>
          <option value="4">May</option>
          <option value="5">June</option>
          <option value="6">July</option>
          <option value="7">August</option>
          <option value="8">September</option>
          <option value="9">October</option>
          <option value="10">November</option>
          <option value="11">December</option>
        </select>
      </div>

      <div className="form-card">
        <ExpenseForm onAddExpense={addExpenseHandler} />
      </div>

      {/* 🔽 IMPORTANT: filteredExpenses pass karo */}
      <ExpenseList
        expenses={filteredExpenses}
        onDeleteExpense={deleteExpenseHandler}
      />
    </div>
  );
}

export default App;
