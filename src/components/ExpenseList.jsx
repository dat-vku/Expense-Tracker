function ExpenseList({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div>
      <h3>Total: ${total.toFixed(2)}</h3>
      <ul>
        {expenses.map((exp, index) => (
          <li key={index}>
            {exp.title} - ${exp.amount} ({exp.category})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseList;
