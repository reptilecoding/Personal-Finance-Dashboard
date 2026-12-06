import { useState } from 'react';
import card from '../Images/credit-card.png';
import spotify from '../Images/spotify.png';
import gas from '../Images/gas-pump.png';
import supermark from '../Images/supermarket.png';
import appstore from '../Images/app.png';
import bank from '../Images/bank.png';
import noti from '../Images/images.png';

const initialNotifications = [
  {
    icon: card,
    title: "Salary deposit received",
    body: "Your paycheck of +$5,900 has landed in your checking account.",
    time: "2 min ago",
    color: "#34d399",
    unread: true,
    type: "income",
  },
  {
    icon: supermark,
    title: "Budget alert — Groceries",
    body: "You've used 92% of your $400 grocery budget this month.",
    time: "1 hour ago",
    color: "#f59e0b",
    unread: true,
    type: "alert",
  },
  {
    icon: spotify,
    title: "Subscription renewed",
    body: "Spotify Premium renewed for $9.99. Next charge Feb 28.",
    time: "3 hours ago",
    color: "#a855f7",
    unread: true,
    type: "subscription",
  },
  {
    icon: gas,
    title: "Large transaction detected",
    body: "A $54.20 charge at Shell Gas Station was made on your card ending 4821.",
    time: "Yesterday, 9:18 AM",
    color: "#f43f5e",
    unread: false,
    type: "alert",
  },
  {
    icon: bank,
    title: "Transfer completed",
    body: "Your $1,200 transfer to Chase Savings has cleared.",
    time: "Jan 27, 4:12 PM",
    color: "#3b82f6",
    unread: false,
    type: "transfer",
  },
  {
    icon: appstore,
    title: "New savings goal reached",
    body: "Congrats! You hit 72% of your New Apartment goal.",
    time: "Jan 26, 11:00 AM",
    color: "#34d399",
    unread: false,
    type: "goal",
  },
];

const filters = ["All", "Unread", "Alerts", "Income"];

function NotificationItem({ icon, title, body, time, color, unread, onMarkRead }) {
  return (
    <div
      className={`flex items-start gap-4 px-5 py-4 rounded-xl transition-colors cursor-pointer ${
        unread ? "bg-[#141428] hover:bg-[#1F1F33]" : "hover:bg-[#141428]"
      }`}
      onClick={onMarkRead}
    >
      {/* Icon + unread dot */}
      <div className="relative shrink-0">
        <img src={icon} alt="" className="size-10 rounded-lg bg-[#1F1F33] p-2" />
        {unread && (
          <span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-[#34d399] border-2 border-[#0D0D1C]" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-3">
          <h5 className={`text-sm font-semibold truncate ${unread ? "text-white" : "text-[#B8B8B8]"}`}>
            {title}
          </h5>
          <span className="text-[#B8B8B8] text-xs whitespace-nowrap">{time}</span>
        </div>
        <p className="text-[#B8B8B8] text-xs mt-1 leading-relaxed">{body}</p>
      </div>

      {/* Type accent bar */}
      <span className="w-1 self-stretch rounded-full shrink-0" style={{ backgroundColor: color }} />
    </div>
  );
}

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState("All");
  const unreadCount = notifications.filter((n) => n.unread).length;

  const visible = notifications.filter((n) => {
    if (activeFilter === "Unread") return n.unread;
    if (activeFilter === "Alerts") return n.type === "alert";
    if (activeFilter === "Income") return n.type === "income";
    return true;
  });

  const markRead = (index) => {
    setNotifications((prev) =>
      prev.map((n, i) => (i === index ? { ...n, unread: false } : n))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const clearAll = () => setNotifications([]);

  return (
    <div className="flex flex-col gap-6">
      {/* Header card */}
      <div className="bg-[#0D0D1C] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-white font-bold text-xl">Notifications</h3>
            <span className="text-[#B8B8B8] text-sm">
              {unreadCount > 0
                ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}`
                : "You're all caught up"}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={markAllRead}
              disabled={unreadCount === 0}
              className="text-[#34d399] font-bold text-sm cursor-pointer disabled:text-[#4a4a5a] disabled:cursor-not-allowed"
            >
              Mark all read
            </button>
            <button
              onClick={clearAll}
              className="text-[#B8B8B8] hover:text-[#f43f5e] font-bold text-sm cursor-pointer"
            >
              Clear all
            </button>
          </div>
        </div>

        {/* Filter pills */}
        <div className="flex items-center gap-2 mt-5 bg-[#111124] h-10 w-fit rounded-xl text-sm font-bold px-1">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                activeFilter === f
                  ? "bg-[#1F1F33] text-white"
                  : "text-[#B8B8B8] hover:text-white"
              }`}
            >
              {f}
              {f === "Unread" && unreadCount > 0 && (
                <span className="ml-1.5 inline-flex items-center justify-center bg-[#FF486B] text-white text-[10px] font-medium px-1.5 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* List card */}
      <div className="bg-[#0D0D1C] rounded-xl p-3">
        {visible.length === 0 ? (
          <div className="py-16 text-center">
            <img src={noti} alt="" className="size-10 mx-auto opacity-30 mb-3" />
            <p className="text-white font-semibold">No notifications</p>
            <p className="text-[#B8B8B8] text-sm mt-1">
              {activeFilter === "All"
                ? "You're all clear — nothing to show right now."
                : `No ${activeFilter.toLowerCase()} notifications.`}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            {visible.map((n) => {
              // find original index so markRead targets the right item even when filtered
              const originalIndex = notifications.indexOf(n);
              return (
                <NotificationItem
                  key={originalIndex}
                  {...n}
                  onMarkRead={() => markRead(originalIndex)}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;