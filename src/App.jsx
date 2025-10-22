import { useEffect, useState } from "react";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({ title: "", amount: "", category: "", date: "" });

  // Fetch all expenses
  const fetchExpenses = async () => {
    const res = await fetch("http://localhost:5000/api/expenses");
    const data = await res.json();
    setExpenses(data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // Add expense
  const addExpense = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ title: "", amount: "", category: "", date: "" });
    fetchExpenses();
  };

  // Delete expense
  const deleteExpense = async (id) => {
    await fetch(`http://localhost:5000/api/expenses/${id}`, {
      method: "DELETE",
    });
    fetchExpenses();
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-6">💰 Expense Tracker</h1>

      <form onSubmit={addExpense} className="bg-white p-4 rounded-xl shadow-md mb-6">
        <div className="grid grid-cols-2 gap-2">
          <input type="text" placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="border p-2 rounded"
            required
          />
          <input type="number" placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            className="border p-2 rounded"
            required
          />
          <input type="text" placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="border p-2 rounded"
          />
          <input type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="border p-2 rounded"
            required
          />
        </div>
        <button className="mt-3 w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Add Expense
        </button>
      </form>

      <div className="bg-white p-4 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-3">All Expenses</h2>
        {expenses.length === 0 ? (
          <p>No expenses yet.</p>
        ) : (
          <ul>
            {expenses.map((ex) => (
              <li key={ex.id} className="flex justify-between items-center border-b py-2">
                <div>
                  <p className="font-medium">{ex.title}</p>
                  <p className="text-sm text-gray-500">
                    {ex.category} — {ex.date}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold">${ex.amount}</span>
                  <button
                    onClick={() => deleteExpense(ex.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    ✖
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
