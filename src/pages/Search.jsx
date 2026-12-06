import { useState } from 'react';
import searchicon from '../Images/search.png';
import appstore from '../Images/app.png';
import card from '../Images/credit-card.png';
import spotify from '../Images/spotify.png';
import gas from '../Images/gas-pump.png';
import bank from '../Images/bank.png';
import bakery from '../Images/bread.png';
import supermark from '../Images/supermarket.png';

// Same shape as the `transactions` array in App.jsx so RecentTransactions-style rows work here too
const allTransactions = [
  { icon: appstore,  title: "Whole Foods Market", time: "Today 10:42 AM",   money: "-$86.40",  color: "#f43f5e" },
  { icon: card,      title: "Salary Deposit",     time: "Jan 29, 8:00 AM",   money: "+$5,900",   color: "#34d399" },
  { icon: spotify,   title: "Spotify Premium",    time: "Jan 28, 10:42 AM",  money: "-$9.99",    color: "#f43f5e" },
  { icon: gas,       title: "Shell Gas Station",  time: "Jan 28, 9:18 AM",   money: "-$54.20",   color: "#f43f5e" },
  { icon: bank,      title: "Chase Bank Transfer",time: "Jan 27, 4:12 PM",   money: "-$1,200",   color: "#f43f5e" },
  { icon: bakery,    title: "Corner Bakery",      time: "Jan 27, 8:30 AM",   money: "-$12.75",   color: "#f43f5e" },
  { icon: supermark, title: "Trader Joe's",       time: "Jan 26, 6:05 PM",   money: "-$64.10",   color: "#f43f5e" },
  { icon: card,      title: "Freelance Payout",   time: "Jan 25, 1:00 PM",   money: "+$1,450",   color: "#34d399" },
];

const categories = [
  { label: "Groceries",     icon: supermark },
  { label: "Dining",        icon: bakery },
  { label: "Transport",     icon: gas },
  { label: "Subscriptions", icon: spotify },
  { label: "Income",        icon: card },
  { label: "Banking",       icon: bank },
];

function SearchResult({ icon, title, time, money, color }) {
  return (
    <div className="flex items-center justify-between py-3 px-5 hover:bg-[#141428] rounded-xl cursor-pointer">
      <div className="flex items-center gap-3">
        <img src={icon} alt="" className="size-9 rounded-lg bg-[#1F1F33] p-1.5" />
        <div>
          <h5 className="text-white font-semibold text-sm">{title}</h5>
          <span className="text-[#B8B8B8] text-xs">{time}</span>
        </div>
      </div>
      <span className="font-bold text-sm" style={{ color }}>{money}</span>
    </div>
  );
}

function Search() {
  const [query, setQuery] = useState('');

  const filtered = query.trim()
    ? allTransactions.filter((t) =>
        t.title.toLowerCase().includes(query.toLowerCase())
      )
    : allTransactions;

  return (
    <div className="flex flex-col gap-6">
      {/* Search bar */}
      <div className="bg-[#0D0D1C] rounded-xl p-5">
        <h3 className="text-white font-bold text-xl mb-1">Search</h3>
        <span className="text-[#B8B8B8] text-sm">
          Find transactions, merchants, or categories
        </span>

        <div className="mt-4 flex items-center gap-3 bg-[#111124] rounded-xl px-4 h-12">
          <img src={searchicon} alt="" className="size-5 opacity-70" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search transactions..."
            className="flex-1 bg-transparent outline-none text-white placeholder-[#B8B8B8] text-sm"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-[#B8B8B8] hover:text-white text-sm cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Category shortcuts */}
      <div className="bg-[#0D0D1C] rounded-xl p-5">
        <h5 className="text-white font-bold mb-4">Browse by category</h5>
        <div className="grid grid-cols-3 gap-3">
          {categories.map((c, i) => (
            <button
              key={i}
              onClick={() => setQuery(c.label)}
              className="flex items-center gap-3 bg-[#111124] hover:bg-[#1F1F33] rounded-xl px-4 py-3 text-left cursor-pointer"
            >
              <img src={c.icon} alt="" className="size-7 rounded-md bg-white p-1" />
              <span className="text-white text-sm font-medium">{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="bg-[#0D0D1C] rounded-xl p-5">
        <div className="flex items-center justify-between mb-2">
          <h5 className="text-white font-bold">
            {query ? `Results for "${query}"` : 'All transactions'}
          </h5>
          <span className="text-[#B8B8B8] text-sm">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-[#B8B8B8] text-sm">
              No matches for "{query}". Try a different keyword.
            </p>
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-[#1F1F33]">
            {filtered.map((t, i) => (
              <SearchResult key={i} {...t} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;