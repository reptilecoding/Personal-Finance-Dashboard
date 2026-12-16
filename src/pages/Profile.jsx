import { useState } from 'react';
import prof from '../Images/profile.png';
import card from '../Images/credit-card.png';
import bank from '../Images/bank.png';
import appstore from '../Images/app.png';
import spotify from '../Images/spotify.png';
import gas from '../Images/gas-pump.png';
import View from '../pages/viewall.jsx';
import {
  Link,
  NavLink,
  Routes,
  Route,
  useNavigate,
  useLocation 
} from "react-router";



const user = {
  name: "Alex Morgan",
  email: "alex.morgan@vault.app",
  phone: "+1 (555) 018-4420",
  location: "San Francisco, CA, USA",
  joined: "March 2019",
  plan: "Premium",
  avatar: prof,
};

const stats = [
  { label: "Total Balance", value: "$24,318.50", color: "#34d399" },
  { label: "Monthly Income", value: "$5,900.00", color: "#3b82f6" },
  { label: "Monthly Spend", value: "$3,210.40", color: "#f43f5e" },
  { label: "Savings Rate", value: "53%", color: "#a855f7" },
];

const linkedAccounts = [
  { icon: bank,     name: "Chase Checking",   detail: "•••• 4821", balance: "$18,240.10", color: "#3b82f6" },
  { icon: bank,     name: "Chase Savings",    detail: "•••• 9034", balance: "$6,078.40",  color: "#34d399" },
  { icon: card,     name: "Vault Platinum",   detail: "•••• 7712", balance: "$2,400.00",  color: "#a855f7" },
];

const recentActivity = [
  { icon: appstore, title: "Whole Foods Market", time: "Today 10:42 AM",  money: "-$86.40", color: "#f43f5e" },
  { icon: card,     title: "Salary Deposit",     time: "Jan 29, 8:00 AM", money: "+$5,900", color: "#34d399" },
  { icon: spotify,  title: "Spotify Premium",    time: "Jan 28, 10:42 AM",money: "-$9.99",  color: "#f43f5e" },
  { icon: gas,      title: "Shell Gas Station",  time: "Jan 28, 9:18 AM", money: "-$54.20", color: "#f43f5e" },
];

const tabs = ["Overview", "Accounts", "Activity", "Settings"];

function StatCard({ label, value, color }) {
  return (
    <div className="bg-[#111124] rounded-xl p-4 flex flex-col gap-1">
      <span className="text-[#B8B8B8] text-xs">{label}</span>
      <span className="text-white font-bold text-lg" style={{ color }}>
        {value}
      </span>
    </div>
  );
}

function AccountRow({ icon, name, detail, balance, color }) {
  return (
    <div className="flex items-center justify-between py-3 px-4 hover:bg-[#141428] rounded-xl cursor-pointer">
      <div className="flex items-center gap-3">
        <img src={icon} alt="" className="size-9 rounded-lg bg-[#1F1F33] p-1.5" />
        <div>
          <h5 className="text-white font-semibold text-sm">{name}</h5>
          <span className="text-[#B8B8B8] text-xs">{detail}</span>
        </div>
      </div>
      <span className="font-bold text-sm" style={{ color }}>{balance}</span>
    </div>
  );
}

function ActivityRow({ icon, title, time, money, color }) {
  return (
    <div className="flex items-center justify-between py-3 px-4 hover:bg-[#141428] rounded-xl cursor-pointer">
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

function Profile() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="flex flex-col gap-6">
      {/* ── Profile header card ── */}
      <div className="bg-[#0D0D1C] rounded-xl p-6 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <img
            src={user.avatar}
            alt="Profile"
            className="size-20 rounded-full bg-[#111124] border-2 border-[#1F1F33]"
          />
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-white font-bold text-xl">{user.name}</h3>
              <span className="bg-[#34d399]/15 text-[#34d399] text-xs font-bold px-2.5 py-0.5 rounded-full">
                {user.plan}
              </span>
            </div>
            <p className="text-[#B8B8B8] text-sm mt-1">{user.email}</p>
            <p className="text-[#B8B8B8] text-xs mt-0.5">
              {user.location} · Joined {user.joined}
            </p>
          </div>
        </div>
      
      </div>

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      {/* ── Tab bar (same pill style as Notifications/Search) ── */}
      <div className="flex items-center gap-2 bg-[#111124] h-10 w-fit rounded-xl text-sm font-bold px-1">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-3 py-1.5 rounded-lg cursor-pointer ${
              activeTab === t
                ? "bg-[#1F1F33] text-white"
                : "text-[#B8B8B8] hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* ── Tab content ── */}
      {activeTab === "Overview" && (
        <div className="flex gap-4">
          {/* Linked accounts */}
          <div className="bg-[#0D0D1C] rounded-xl p-4 flex-1">
            <div className="flex items-center justify-between px-1 mb-2">
              <h5 className="text-white font-bold">Linked Accounts</h5>
              <Link to="/AddAccount" className="text-[#34d399] text-sm font-bold cursor-pointer hover:underline">+ Add</Link>
            </div>
            <div className="flex flex-col gap-1">
              {linkedAccounts.map((a, i) => (
                <AccountRow key={i} {...a} />
              ))}
            </div>
          </div>

          {/* Recent activity */}
          <div className="bg-[#0D0D1C] rounded-xl p-4 flex-1">
            <div className="flex items-center justify-between px-1 mb-2">
              <h5 className="text-white font-bold">Recent Activity</h5>
              <Link to="/View" className="text-[#34d399] text-sm font-bold cursor-pointer hover:underline">View all</Link>
            </div>
            <div className="flex flex-col gap-1">
              {recentActivity.map((a, i) => (
                <ActivityRow key={i} {...a} />
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "Accounts" && (
        <div className="bg-[#0D0D1C] rounded-xl p-4">
          <h5 className="text-white font-bold px-1 mb-2">All Accounts</h5>
          <div className="flex flex-col gap-1">
            {linkedAccounts.map((a, i) => (
              <AccountRow key={i} {...a} />
            ))}
          </div>
        </div>
      )}

      {activeTab === "Activity" && (
        <div className="bg-[#0D0D1C] rounded-xl p-4">
          <h5 className="text-white font-bold px-1 mb-2">Full Activity</h5>
          <div className="flex flex-col gap-1">
            {recentActivity.map((a, i) => (
              <ActivityRow key={i} {...a} />
            ))}
          </div>
        </div>
      )}

      {activeTab === "Settings" && (
        <div className="bg-[#0D0D1C] rounded-xl p-6 flex flex-col gap-5">
          <h5 className="text-white font-bold">Account Settings</h5>

          {/* Editable fields */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Full name", value: user.name },
              { label: "Email", value: user.email },
              { label: "Phone", value: user.phone },
              { label: "Location", value: user.location },
            ].map((f, i) => (
              <div key={i} className="flex flex-col gap-1">
                <label className="text-[#B8B8B8] text-xs">{f.label}</label>
                <input
                  defaultValue={f.value}
                  className="bg-[#111124] rounded-xl h-11 px-4 text-white text-sm outline-none focus:ring-1 focus:ring-[#34d399]"
                />
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 mt-2">
            <button className="bg-[#34d399] text-[#07070F] font-bold text-sm px-5 py-2.5 rounded-xl cursor-pointer hover:bg-[#2bc48a]">
              Save changes
            </button>
            <button className="text-[#B8B8B8] hover:text-white font-bold text-sm cursor-pointer">
              Cancel
            </button>
          </div>
        </div>
      )}
      
    </div>
  );
}

export default Profile;