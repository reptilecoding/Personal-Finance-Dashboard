import React, { useState } from "react";

const monthlyAnalytics = [
  { month: "Aug", income: 5800, expenses: 3400, savingsRate: 41 },
  { month: "Sep", income: 6100, expenses: 3950, savingsRate: 35 },
  { month: "Oct", income: 5900, expenses: 3100, savingsRate: 47 },
  { month: "Nov", income: 6400, expenses: 4200, savingsRate: 34 },
  { month: "Dec", income: 7200, expenses: 4850, savingsRate: 33 },
  { month: "Jan", income: 6840, expenses: 3210, savingsRate: 53 },
];

const categoryBreakdown = [
  { name: "Housing & Rent", amount: 2800, percent: 45, color: "#34d399", change: "+0.0%" },
  { name: "Food & Groceries", amount: 1650, percent: 21, color: "#3b82f6", change: "-8.4%" },
  { name: "Transport & Fuel", amount: 1050, percent: 13, color: "#a855f7", change: "-3.1%" },
  { name: "Entertainment & Subs", amount: 1340, percent: 11, color: "#f59e0b", change: "+12.0%" },
  { name: "Shopping & Other", amount: 3000, percent: 10, color: "#f43f5e", change: "-5.2%" },
];

const recurringBills = [
  { name: "Apartment Lease", date: "Feb 1, 2026", amount: "$1,450.00", status: "Scheduled" },
  { name: "Spotify Premium", date: "Feb 4, 2026", amount: "$9.99", status: "Auto-pay" },
  { name: "iCloud+ 2TB Storage", date: "Feb 9, 2026", amount: "$9.99", status: "Auto-pay" },
  { name: "Gym Membership", date: "Feb 15, 2026", amount: "$49.00", status: "Auto-pay" },
];

function Analytics() {
  const [selectedMetric, setSelectedMetric] = useState("both");
  const maxVal = 8000;

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white font-bold text-2xl tracking-wide">Analytics</h2>
          <p className="text-[#B8B8B8] text-sm mt-1">
            Deep dive into your cash flow, spending habits, and savings efficiency
          </p>
        </div>

        {/* FILTER TOGGLE PILL */}
        <div className="flex items-center gap-1 p-1 bg-[#111124] rounded-xl text-xs font-bold">
          <button
            onClick={() => setSelectedMetric("both")}
            className={`px-3 py-1.5 rounded-lg cursor-pointer transition ${
              selectedMetric === "both" ? "bg-[#1F1F33] text-white" : "text-[#B8B8B8] hover:text-white"
            }`}
          >
            All Flow
          </button>
          <button
            onClick={() => setSelectedMetric("income")}
            className={`px-3 py-1.5 rounded-lg cursor-pointer transition ${
              selectedMetric === "income" ? "bg-[#1F1F33] text-[#34d399]" : "text-[#B8B8B8] hover:text-white"
            }`}
          >
            Income
          </button>
          <button
            onClick={() => setSelectedMetric("expenses")}
            className={`px-3 py-1.5 rounded-lg cursor-pointer transition ${
              selectedMetric === "expenses" ? "bg-[#1F1F33] text-[#f43f5e]" : "text-[#B8B8B8] hover:text-white"
            }`}
          >
            Expenses
          </button>
        </div>
      </div>

      {/* TOP 4 ANALYTICS KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-[#0D0D1C] p-5 rounded-xl border border-gray-800/60">
          <span className="text-[#B8B8B8] text-xs font-semibold tracking-wider uppercase">
            Avg. Monthly Income
          </span>
          <div className="flex items-baseline justify-between mt-3">
            <h3 className="text-white font-bold text-2xl">$6,373</h3>
            <span className="text-[#34d399] text-xs font-semibold bg-[#34d399]/10 px-2 py-0.5 rounded-full">
              +6.4%
            </span>
          </div>
          <p className="text-[#B8B8B8] text-xs mt-2">Last 5 months average</p>
        </div>

        <div className="bg-[#0D0D1C] p-5 rounded-xl border border-gray-800/60">
          <span className="text-[#B8B8B8] text-xs font-semibold tracking-wider uppercase">
            Avg. Monthly Spend
          </span>
          <div className="flex items-baseline justify-between mt-3">
            <h3 className="text-white font-bold text-2xl">$3,785</h3>
            <span className="text-[#34d399] text-xs font-semibold bg-[#34d399]/10 px-2 py-0.5 rounded-full">
              -15.2% vs Dec
            </span>
          </div>
          <p className="text-[#B8B8B8] text-xs mt-2">Lowest spend was Jan ($3,210)</p>
        </div>

        <div className="bg-[#0D0D1C] p-5 rounded-xl border border-gray-800/60">
          <span className="text-[#B8B8B8] text-xs font-semibold tracking-wider uppercase">
            Net Cash Retained
          </span>
          <div className="flex items-baseline justify-between mt-3">
            <h3 className="text-white font-bold text-2xl">+$15,530</h3>
            <span className="text-[#34d399] text-xs font-semibold bg-[#34d399]/10 px-2 py-0.5 rounded-full">
              6-Mo Total
            </span>
          </div>
          <p className="text-[#B8B8B8] text-xs mt-2">40.6% cumulative savings ratio</p>
        </div>

        <div className="bg-[#0D0D1C] p-5 rounded-xl border border-gray-800/60">
          <span className="text-[#B8B8B8] text-xs font-semibold tracking-wider uppercase">
            Daily Burn Rate
          </span>
          <div className="flex items-baseline justify-between mt-3">
            <h3 className="text-white font-bold text-2xl">$107.00</h3>
            <span className="text-[#f59e0b] text-xs font-semibold bg-[#f59e0b]/10 px-2 py-0.5 rounded-full">
              On Track
            </span>
          </div>
          <p className="text-[#B8B8B8] text-xs mt-2">Target budget: $120.00 / day</p>
        </div>
      </div>

      {/* MIDDLE ROW: BAR COMPARISON CHART + CATEGORY BREAKDOWN */}
      <div className="flex flex-col xl:flex-row gap-4">
        {/* 6-MONTH INCOME VS EXPENSES CHART */}
        <div className="bg-[#0D0D1C] flex-1 p-6 rounded-xl border border-gray-800/60">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="text-white font-bold text-xl">Income vs. Expenses</h4>
              <p className="text-[#B8B8B8] text-sm">Monthly comparison (Aug 2025 – Jan 2026)</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-[#B8B8B8]">
                <span className="size-2.5 rounded-full bg-[#34d399] inline-block" />
                Income
              </span>
              <span className="flex items-center gap-1.5 text-[#B8B8B8]">
                <span className="size-2.5 rounded-full bg-[#f43f5e] inline-block" />
                Expenses
              </span>
            </div>
          </div>

          {/* BARS */}
          <div className="h-[260px] flex items-end justify-between gap-4 pt-6 px-2 border-b border-gray-800">
            {monthlyAnalytics.map((item) => {
              const incomeHeight = Math.round((item.income / maxVal) * 210);
              const expenseHeight = Math.round((item.expenses / maxVal) * 210);

              return (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="flex items-end gap-1.5 h-[215px]">
                    {(selectedMetric === "both" || selectedMetric === "income") && (
                      <div
                        style={{ height: `${incomeHeight}px` }}
                        title={`Income: $${item.income.toLocaleString()}`}
                        className="w-4 sm:w-6 bg-[#34d399] rounded-t-md transition-all duration-300 group-hover:brightness-110"
                      />
                    )}
                    {(selectedMetric === "both" || selectedMetric === "expenses") && (
                      <div
                        style={{ height: `${expenseHeight}px` }}
                        title={`Expenses: $${item.expenses.toLocaleString()}`}
                        className="w-4 sm:w-6 bg-[#f43f5e] rounded-t-md transition-all duration-300 group-hover:brightness-110"
                      />
                    )}
                  </div>
                  <span className="text-[#B8B8B8] text-xs font-semibold pb-2">{item.month}</span>
                </div>
              );
            })}
          </div>

          {/* SAVINGS RATE FOOTER STRIP */}
          <div className="grid grid-cols-6 gap-2 pt-3 text-center">
            {monthlyAnalytics.map((item) => (
              <div key={item.month}>
                <span className="text-[11px] text-[#B8B8B8] block">Saved</span>
                <span className="text-xs font-bold text-[#34d399]">{item.savingsRate}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* CATEGORY SPENDING BREAKDOWN */}
        <div className="bg-[#0D0D1C] w-full xl:w-[400px] p-6 rounded-xl border border-gray-800/60">
          <div className="mb-5">
            <h4 className="text-white font-bold text-xl">Category Breakdown</h4>
            <p className="text-[#B8B8B8] text-sm">Where your $3,210 went in Jan</p>
          </div>

          <div className="space-y-4">
            {categoryBreakdown.map((cat) => (
              <div key={cat.name}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-white font-medium">{cat.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#B8B8B8] text-xs">{cat.change}</span>
                    <span className="text-white font-bold">${cat.amount}</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-[#111124] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${cat.percent}%`, backgroundColor: cat.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM ROW: UPCOMING RECURRING & SMART INSIGHTS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* UPCOMING RECURRING EXPENSES */}
        <div className="bg-[#0D0D1C] p-6 rounded-xl border border-gray-800/60">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-white font-bold text-xl">Recurring Commitments</h4>
              <p className="text-[#B8B8B8] text-sm">Scheduled subscriptions & fixed bills</p>
            </div>
            <span className="text-xs font-bold text-[#34d399] bg-[#34d399]/10 px-3 py-1 rounded-full">
              $1,518.98 / mo
            </span>
          </div>

          <div className="divide-y divide-gray-800/80">
            {recurringBills.map((bill) => (
              <div key={bill.name} className="py-3.5 flex items-center justify-between">
                <div>
                  <p className="text-white font-semibold text-sm">{bill.name}</p>
                  <span className="text-[#B8B8B8] text-xs">{bill.date}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-[#B8B8B8] bg-[#111124] px-2.5 py-1 rounded-lg">
                    {bill.status}
                  </span>
                  <span className="text-white font-bold text-sm">{bill.amount}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FINANCIAL HEALTH & INSIGHTS */}
        <div className="bg-[#0D0D1C] p-6 rounded-xl border border-gray-800/60 flex flex-col justify-between">
          <div>
            <h4 className="text-white font-bold text-xl">Spending Insights</h4>
            <p className="text-[#B8B8B8] text-sm mb-5">Automated observations from your activity</p>

            <div className="space-y-3 ">
              <div className="p-4 rounded-xl bg-[#111124] border-l-4 border-[#34d399] hover:bg-[#a63d40] transition-colors duration-300 ease-out">
                <p className="text-white font-semibold text-sm">Strong Savings Momentum</p>
                <p className="text-[#B8B8B8] text-xs mt-1">
                  Your January savings rate hit <span className="text-[#34d399] font-bold">53%</span>, beating your 50% target for the first time in 4 months.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#111124] border-l-4 border-[#3b82f6] hover:bg-[#a63d40] transition-colors duration-300 ease-out">
                <p className="text-white font-semibold text-sm">Grocery Spend Down 8.4%</p>
                <p className="text-[#B8B8B8] text-xs mt-1">
                  You spent $62 less on Food & Groceries compared to December while maintaining the same transaction count.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#111124] border-l-4 border-[#f59e0b] hover:bg-[#a63d40] transition-colors duration-300 ease-out">
                <p className="text-white font-semibold text-sm">Subscription Creep Alert</p>
                <p className="text-[#B8B8B8] text-xs mt-1">
                  Entertainment & Subscriptions rose 12% over the last 60 days. Review unused recurring plans.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;