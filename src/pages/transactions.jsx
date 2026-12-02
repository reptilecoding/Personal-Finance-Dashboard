import React, { useState } from "react";

const initialTransactions = [
  {
    id: "TX-9041",
    merchant: "Whole Foods Market",
    category: "Groceries",
    account: "Vault Metal •••• 4829",
    date: "Jan 30, 2026 • 10:42 AM",
    status: "Completed",
    type: "expense",
    amount: 86.4,
  },
  {
    id: "TX-9040",
    merchant: "Salary Deposit — Acme Corp",
    category: "Payroll",
    account: "Vault Checking",
    date: "Jan 29, 2026 • 8:00 AM",
    status: "Completed",
    type: "income",
    amount: 5900.0,
  },
  {
    id: "TX-9039",
    merchant: "Spotify Premium",
    category: "Subscriptions",
    account: "Virtual Shield •••• 9014",
    date: "Jan 28, 2026 • 10:42 AM",
    status: "Completed",
    type: "expense",
    amount: 9.99,
  },
  {
    id: "TX-9038",
    merchant: "Shell Gas Station",
    category: "Transport",
    account: "Vault Metal •••• 4829",
    date: "Jan 28, 2026 • 9:18 AM",
    status: "Completed",
    type: "expense",
    amount: 54.2,
  },
  {
    id: "TX-9037",
    merchant: "Apple Store",
    category: "Electronics",
    account: "Vault Metal •••• 4829",
    date: "Jan 24, 2026 • 4:15 PM",
    status: "Pending",
    type: "expense",
    amount: 249.0,
  },
  {
    id: "TX-9036",
    merchant: "Freelance UI Design Retainer",
    category: "Client Income",
    account: "Vault Checking",
    date: "Jan 21, 2026 • 2:10 PM",
    status: "Completed",
    type: "income",
    amount: 940.0,
  },
  {
    id: "TX-9035",
    merchant: "Apartment Lease Payment",
    category: "Housing",
    account: "Vault Checking",
    date: "Jan 15, 2026 • 9:00 AM",
    status: "Completed",
    type: "expense",
    amount: 1450.0,
  },
  {
    id: "TX-9034",
    merchant: "Blue Bottle Coffee",
    category: "Dining",
    account: "Vault Metal •••• 4829",
    date: "Jan 12, 2026 • 8:50 AM",
    status: "Completed",
    type: "expense",
    amount: 6.75,
  },
];

function Actions() {
  const [items, setItems] = useState(initialTransactions);
  const [filterType, setFilterType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  // New transaction form state
  const [merchant, setMerchant] = useState("");
  const [category, setCategory] = useState("Groceries");
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");

  const filteredItems = items.filter((tx) => {
    const matchesSearch =
      tx.merchant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.id.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;
    if (filterType === "income") return tx.type === "income";
    if (filterType === "expense") return tx.type === "expense";
    if (filterType === "pending") return tx.status === "Pending";
    return true;
  });

  const totalIncome = items
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = items
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const handleAddTransaction = (e) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!merchant.trim() || isNaN(numericAmount) || numericAmount <= 0) return;

    const newTx = {
      id: `TX-${Math.floor(9042 + Math.random() * 900)}`,
      merchant: merchant.trim(),
      category,
      account: type === "income" ? "Vault Checking" : "Vault Metal •••• 4829",
      date: "Just now",
      status: "Completed",
      type,
      amount: numericAmount,
    };

    setItems([newTx, ...items]);
    setMerchant("");
    setAmount("");
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-white font-bold text-2xl tracking-wide">Transactions</h2>
          <p className="text-[#B8B8B8] text-sm mt-1">
            Complete ledger of incoming deposits, card purchases, and transfers
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-[#34d399] hover:brightness-110 text-[#07070F] font-bold text-sm px-4 py-2 rounded-xl cursor-pointer transition w-fit"
        >
          + Add Transaction
        </button>
      </div>

      {/* SUMMARY STRIP */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#0D0D1C] p-5 rounded-xl border border-gray-800/60">
          <span className="text-[#B8B8B8] text-xs font-semibold uppercase tracking-wider">
            Total Inflow
          </span>
          <h3 className="text-[#34d399] font-bold text-2xl mt-2">
            +${totalIncome.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </h3>
        </div>

        <div className="bg-[#0D0D1C] p-5 rounded-xl border border-gray-800/60">
          <span className="text-[#B8B8B8] text-xs font-semibold uppercase tracking-wider">
            Total Outflow
          </span>
          <h3 className="text-[#f43f5e] font-bold text-2xl mt-2">
            -${totalExpenses.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </h3>
        </div>

        <div className="bg-[#0D0D1C] p-5 rounded-xl border border-gray-800/60">
          <span className="text-[#B8B8B8] text-xs font-semibold uppercase tracking-wider">
            Net Balance Change
          </span>
          <h3 className="text-white font-bold text-2xl mt-2">
            {totalIncome - totalExpenses >= 0 ? "+" : "-"}$
            {Math.abs(totalIncome - totalExpenses).toLocaleString("en-US", {
              minimumFractionDigits: 2,
            })}
          </h3>
        </div>
      </div>

      {/* FILTER & SEARCH BAR */}
      <div className="bg-[#0D0D1C] p-5 rounded-xl border border-gray-800/60">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          {/* FILTER PILLS */}
          <div className="flex items-center gap-1.5 p-1 bg-[#111124] w-fit rounded-xl text-xs font-bold">
            {[
              { key: "all", label: "All" },
              { key: "income", label: "Income" },
              { key: "expense", label: "Expenses" },
              { key: "pending", label: "Pending" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilterType(tab.key)}
                className={`px-3.5 py-1.5 rounded-lg cursor-pointer transition ${
                  filterType === tab.key
                    ? "bg-[#1F1F33] text-white"
                    : "text-[#B8B8B8] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* SEARCH INPUT */}
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search merchant, category, or ID..."
            className="bg-[#111124] text-white placeholder-[#B8B8B8] text-sm px-4 py-2 rounded-xl border border-gray-800 focus:outline-none focus:border-[#34d399] w-full lg:w-80"
          />
        </div>

        {/* TRANSACTIONS TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-800 text-[#B8B8B8] text-xs uppercase tracking-wider">
                <th className="py-3 px-3">Merchant</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Account</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/70 text-sm">
              {filteredItems.map((tx) => (
                <tr key={tx.id} className="hover:bg-[#111124]/60 transition">
                  <td className="py-4 px-3">
                    <p className="text-white font-semibold">{tx.merchant}</p>
                    <span className="text-[#B8B8B8] text-xs">{tx.id}</span>
                  </td>
                  <td className="py-4 px-3">
                    <span className="bg-[#111124] text-[#B8B8B8] text-xs font-medium px-2.5 py-1 rounded-lg">
                      {tx.category}
                    </span>
                  </td>
                  <td className="py-4 px-3 text-[#B8B8B8] text-xs">{tx.account}</td>
                  <td className="py-4 px-3 text-[#B8B8B8] text-xs">{tx.date}</td>
                  <td className="py-4 px-3">
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                        tx.status === "Completed"
                          ? "bg-[#34d399]/10 text-[#34d399]"
                          : "bg-[#f59e0b]/10 text-[#f59e0b]"
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                  <td
                    className={`py-4 px-3 text-right font-bold ${
                      tx.type === "income" ? "text-[#34d399]" : "text-[#f43f5e]"
                    }`}
                  >
                    {tx.type === "income" ? "+" : "-"}$
                    {tx.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}

              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-[#B8B8B8] text-sm">
                    No transactions match your current filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD TRANSACTION MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#0D0D1C] border border-gray-800 rounded-2xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-bold text-lg">New Transaction</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-[#B8B8B8] hover:text-white text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddTransaction} className="space-y-4">
              <div>
                <label className="text-[#B8B8B8] text-xs block mb-1">Type</label>
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#111124] rounded-xl text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setType("expense")}
                    className={`py-2 rounded-lg cursor-pointer ${
                      type === "expense" ? "bg-[#1F1F33] text-[#f43f5e]" : "text-[#B8B8B8]"
                    }`}
                  >
                    Expense
                  </button>
                  <button
                    type="button"
                    onClick={() => setType("income")}
                    className={`py-2 rounded-lg cursor-pointer ${
                      type === "income" ? "bg-[#1F1F33] text-[#34d399]" : "text-[#B8B8B8]"
                    }`}
                  >
                    Income
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[#B8B8B8] text-xs block mb-1">Merchant / Title</label>
                <input
                  type="text"
                  required
                  value={merchant}
                  onChange={(e) => setMerchant(e.target.value)}
                  placeholder="e.g. Trader Joe's"
                  className="w-full bg-[#111124] text-white text-sm px-3.5 py-2.5 rounded-xl border border-gray-800 focus:outline-none focus:border-[#34d399]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[#B8B8B8] text-xs block mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-[#111124] text-white text-sm px-3 py-2.5 rounded-xl border border-gray-800 focus:outline-none focus:border-[#34d399]"
                  >
                    <option value="Groceries">Groceries</option>
                    <option value="Dining">Dining</option>
                    <option value="Transport">Transport</option>
                    <option value="Subscriptions">Subscriptions</option>
                    <option value="Housing">Housing</option>
                    <option value="Payroll">Payroll</option>
                  </select>
                </div>

                <div>
                  <label className="text-[#B8B8B8] text-xs block mb-1">Amount ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-[#111124] text-white text-sm px-3.5 py-2.5 rounded-xl border border-gray-800 focus:outline-none focus:border-[#34d399]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-[#111124] text-[#B8B8B8] text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#34d399] text-[#07070F] text-xs font-bold cursor-pointer"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Actions;