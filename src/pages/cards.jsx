import React, { useState } from "react";

const initialCards = [
  {
    id: "vault-black",
    name: "Vault Metal Obsidian",
    type: "Physical Debit",
    network: "VISA",
    last4: "4829",
    fullNumber: "4532  8910  3341  4829",
    expiry: "09/29",
    cvv: "842",
    balance: "12,480.50",
    spentThisMonth: 2140,
    monthlyLimit: 5000,
    frozen: false,
    gradient: "from-[#1F1F33] via-[#151528] to-[#0B0B17]",
    accent: "#34d399",
  },
  {
    id: "vault-virtual",
    name: "Vault Virtual Shield",
    type: "Virtual Disposable",
    network: "MASTERCARD",
    last4: "9014",
    fullNumber: "5412  7500  1928  9014",
    expiry: "11/28",
    cvv: "319",
    balance: "4,502.50",
    spentThisMonth: 1070,
    monthlyLimit: 2500,
    frozen: false,
    gradient: "from-[#0f2922] via-[#0D1E22] to-[#0D0D1C]",
    accent: "#3b82f6",
  },
];

const cardTransactions = {
  "vault-black": [
    { merchant: "Whole Foods Market", category: "Groceries", time: "Today, 10:42 AM", amount: "-$86.40" },
    { merchant: "Shell Gas Station", category: "Transport", time: "Jan 28, 9:18 AM", amount: "-$54.20" },
    { merchant: "Apple Store", category: "Electronics", time: "Jan 24, 4:15 PM", amount: "-$249.00" },
    { merchant: "Blue Bottle Coffee", category: "Dining", time: "Jan 22, 8:50 AM", amount: "-$6.75" },
  ],
  "vault-virtual": [
    { merchant: "Spotify Premium", category: "Subscription", time: "Jan 28, 10:42 AM", amount: "-$9.99" },
    { merchant: "iCloud+ Storage", category: "Subscription", time: "Jan 19, 12:00 PM", amount: "-$9.99" },
    { merchant: "Steam Games", category: "Entertainment", time: "Jan 14, 9:30 PM", amount: "-$39.99" },
  ],
};

function PaymentT() {
  const [cards, setCards] = useState(initialCards);
  const [selectedId, setSelectedId] = useState("vault-black");
  const [showDetails, setShowDetails] = useState(false);
  const [onlinePayments, setOnlinePayments] = useState(true);
  const [internationalUse, setInternationalUse] = useState(true);
  const [contactless, setContactless] = useState(true);

  const activeCard = cards.find((c) => c.id === selectedId) || cards[0];
  const limitPercent = Math.min(
    100,
    Math.round((activeCard.spentThisMonth / activeCard.monthlyLimit) * 100)
  );

  const toggleFreeze = () => {
    setCards((prev) =>
      prev.map((c) => (c.id === activeCard.id ? { ...c, frozen: !c.frozen } : c))
    );
  };

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white font-bold text-2xl tracking-wide">Cards</h2>
          <p className="text-[#B8B8B8] text-sm mt-1">
            Manage physical and virtual cards, security controls, and spending limits
          </p>
        </div>

        <button className="bg-[#34d399] hover:brightness-110 text-[#07070F] font-bold text-sm px-4 py-2 rounded-xl cursor-pointer transition">
          + Issue New Card
        </button>
      </div>

      {/* TOP SECTION: CARD CAROUSEL + CONTROLS */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* LEFT: VISUAL CARDS */}
        <div className="xl:col-span-7 bg-[#0D0D1C] p-6 rounded-xl border border-gray-800/60">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white font-bold text-lg">Your Wallet</h3>
              <p className="text-[#B8B8B8] text-xs">Click a card to inspect or configure</p>
            </div>

            <button
              onClick={() => setShowDetails((prev) => !prev)}
              className="text-xs font-bold text-[#34d399] bg-[#111124] px-3 py-1.5 rounded-lg cursor-pointer hover:bg-[#1F1F33] transition"
            >
              {showDetails ? "Hide Details" : "Show Card Details"}
            </button>
          </div>

          {/* CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cards.map((card) => {
              const isSelected = card.id === activeCard.id;
              return (
                <div
                  key={card.id}
                  onClick={() => setSelectedId(card.id)}
                  className={`relative p-6 rounded-2xl bg-gradient-to-br ${card.gradient} border transition cursor-pointer select-none ${
                    isSelected
                      ? "border-[#34d399] shadow-lg shadow-[#34d399]/10"
                      : "border-gray-800 opacity-80 hover:opacity-100"
                  }`}
                >
                  {/* FROZEN BADGE */}
                  {card.frozen && (
                    <span className="absolute top-4 right-4 bg-[#f43f5e]/20 text-[#f43f5e] border border-[#f43f5e]/40 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                      FROZEN
                    </span>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#B8B8B8] uppercase tracking-wider">
                      {card.type}
                    </span>
                    {!card.frozen && (
                      <span className="text-white font-extrabold text-sm tracking-widest">
                        {card.network}
                      </span>
                    )}
                  </div>

                  <div className="mt-6">
                    <span className="text-[#B8B8B8] text-xs block">Available Balance</span>
                    <span className="text-white font-bold text-2xl">${card.balance}</span>
                  </div>

                  <div className="mt-6 font-mono text-sm tracking-widest text-gray-200">
                    {showDetails && isSelected
                      ? card.fullNumber
                      : `••••  ••••  ••••  ${card.last4}`}
                  </div>

                  <div className="mt-5 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[#B8B8B8] block text-[10px]">CARDHOLDER</span>
                      <span className="text-white font-semibold">User</span>
                    </div>
                    <div className="flex gap-4">
                      <div>
                        <span className="text-[#B8B8B8] block text-[10px]">EXPIRES</span>
                        <span className="text-white font-semibold">{card.expiry}</span>
                      </div>
                      <div>
                        <span className="text-[#B8B8B8] block text-[10px]">CVV</span>
                        <span className="text-white font-semibold">
                          {showDetails && isSelected ? card.cvv : "•••"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* QUICK ACTION BAR */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            <button
              onClick={toggleFreeze}
              className={`py-3 px-4 rounded-xl font-bold text-xs cursor-pointer transition border ${
                activeCard.frozen
                  ? "bg-[#34d399]/15 text-[#34d399] border-[#34d399]/40"
                  : "bg-[#111124] text-[#f43f5e] border-gray-800 hover:bg-[#1F1F33]"
              }`}
            >
              {activeCard.frozen ? "Unfreeze Card" : "Freeze Card"}
            </button>

            <button
              onClick={() => setShowDetails((prev) => !prev)}
              className="py-3 px-4 rounded-xl bg-[#111124] hover:bg-[#1F1F33] text-white font-bold text-xs border border-gray-800 cursor-pointer transition"
            >
              {showDetails ? "Mask Numbers" : "Reveal PIN & CVV"}
            </button>

            <button className="py-3 px-4 rounded-xl bg-[#111124] hover:bg-[#1F1F33] text-white font-bold text-xs border border-gray-800 cursor-pointer transition">
              Replace Card
            </button>
          </div>
        </div>

        {/* RIGHT: SPENDING LIMIT & SECURITY */}
        <div className="xl:col-span-5 bg-[#0D0D1C] p-6 rounded-xl border border-gray-800/60 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-bold text-lg">{activeCard.name}</h3>
                <p className="text-[#B8B8B8] text-xs">Monthly spending limit & permissions</p>
              </div>
              <span className="text-xs font-bold text-[#34d399] bg-[#34d399]/10 px-2.5 py-1 rounded-full">
                {limitPercent}% used
              </span>
            </div>

            {/* SPENDING LIMIT PROGRESS */}
            <div className="mt-5 p-4 bg-[#111124] rounded-xl">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-white font-bold text-lg">
                  ${activeCard.spentThisMonth.toLocaleString()}
                </span>
                <span className="text-[#B8B8B8] text-xs">
                  of ${activeCard.monthlyLimit.toLocaleString()} monthly limit
                </span>
              </div>
              <div className="w-full h-2.5 bg-[#07070F] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${limitPercent}%`,
                    backgroundColor: limitPercent > 85 ? "#f43f5e" : "#34d399",
                  }}
                />
              </div>
            </div>

            {/* SECURITY TOGGLES */}
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between p-3.5 bg-[#111124] rounded-xl">
                <div>
                  <p className="text-white text-sm font-semibold">Online & Recurring Payments</p>
                  <span className="text-[#B8B8B8] text-xs">Allow e-commerce and subscriptions</span>
                </div>
                <button
                  onClick={() => setOnlinePayments(!onlinePayments)}
                  className={`w-11 h-6 rounded-full transition cursor-pointer p-0.5 ${
                    onlinePayments ? "bg-[#34d399]" : "bg-gray-700"
                  }`}
                >
                  <div
                    className={`size-5 rounded-full bg-white transition-transform ${
                      onlinePayments ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-[#111124] rounded-xl">
                <div>
                  <p className="text-white text-sm font-semibold">International Transactions</p>
                  <span className="text-[#B8B8B8] text-xs">Zero FX fee worldwide payments</span>
                </div>
                <button
                  onClick={() => setInternationalUse(!internationalUse)}
                  className={`w-11 h-6 rounded-full transition cursor-pointer p-0.5 ${
                    internationalUse ? "bg-[#34d399]" : "bg-gray-700"
                  }`}
                >
                  <div
                    className={`size-5 rounded-full bg-white transition-transform ${
                      internationalUse ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-[#111124] rounded-xl">
                <div>
                  <p className="text-white text-sm font-semibold">Contactless & Apple Pay</p>
                  <span className="text-[#B8B8B8] text-xs">Tap-to-pay at NFC terminals</span>
                </div>
                <button
                  onClick={() => setContactless(!contactless)}
                  className={`w-11 h-6 rounded-full transition cursor-pointer p-0.5 ${
                    contactless ? "bg-[#34d399]" : "bg-gray-700"
                  }`}
                >
                  <div
                    className={`size-5 rounded-full bg-white transition-transform ${
                      contactless ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: CARD-SPECIFIC ACTIVITY */}
      <div className="bg-[#0D0D1C] p-6 rounded-xl border border-gray-800/60">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white font-bold text-lg">
              Recent Activity on •••• {activeCard.last4}
            </h3>
            <p className="text-[#B8B8B8] text-xs">Filtered by selected card</p>
          </div>
          <span className="text-xs text-[#B8B8B8]">
            {(cardTransactions[activeCard.id] || []).length} operations
          </span>
        </div>

        <div className="divide-y divide-gray-800/80">
          {(cardTransactions[activeCard.id] || []).map((tx, idx) => (
            <div key={idx} className="py-3.5 flex items-center justify-between">
              <div>
                <p className="text-white font-semibold text-sm">{tx.merchant}</p>
                <span className="text-[#B8B8B8] text-xs">
                  {tx.category} • {tx.time}
                </span>
              </div>
              <span className="text-[#f43f5e] font-bold text-sm">{tx.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PaymentT;