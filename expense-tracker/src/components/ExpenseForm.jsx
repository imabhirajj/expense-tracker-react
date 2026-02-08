import {useState} from 'react';

function ExpenseForm({onAddExpense}) {
  const [title,setTitle] = useState('');
  const [amount,setAmount] = useState('');
  const [date,setDate] = useState('');

  function submitHandler(event){
    event.preventDefault();

    if(title==='' || amount==='' || date===''){
      alert('Please fill in all fields');
      return;
    }

    const expenseData = {
      id:Date.now(),
      title,
      amount:Number(amount),
      date:new Date(date)
    };
    onAddExpense(expenseData);
    setTitle('');
    setAmount('');
    setDate('');
  }

    return (
      <form onSubmit={submitHandler} className="expense-form">
        <div className="form-row">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-input"
          ></input>
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="form-input"
          ></input>
        </div>
        <div className="form-row">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="form-input"
          ></input>
          <button type="submit" className="btn-primary">Add Expense</button>
        </div>
      </form>
    );
  }

    export default ExpenseForm;
