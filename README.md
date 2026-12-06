# Vault — Personal Finance Dashboard

A dark-themed personal finance dashboard built with **React**, **React Router**, and **Tailwind CSS**. Track cash flow, spending by category, savings goals, transactions, cards, and account activity — all in one clean, responsive interface.

---

## ✨ Features

- **Dashboard overview** — Cash flow chart (income vs. expenses), spending pie chart by category
- **Time-range pills** — Toggle between 1W / 1M / 3M / 1Y views with per-period stats
- **Recent transactions** — Last 4 operations with icons, timestamps, and color-coded amounts
- **Savings goals** — 4 active goals with progress bars and ETA estimates
- **Analytics page** — Deeper spending breakdowns
- **Cards page** — Payment card management
- **Transactions page** — Full transaction history
- **Search page** — Live, case-insensitive transaction search with category shortcuts
- **Notifications page** — Filterable notification center (All / Unread / Alerts / Income) with mark-read and clear-all
- **Profile page** — User info, stat cards, linked accounts, recent activity, and editable settings
- **Login page** — Standalone sign-in screen with validation and password toggle

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React (function components + hooks) |
| Routing | React Router (`react-router`) |
| Styling | Tailwind CSS (utility classes, dark theme) |
| Charts | Custom chart components (`linechart.jsx`, `piechart.jsx`) |
| Build | Vite (or CRA — adjust to your setup) |

---

## 📁 Project Structure

```
src/
├── App.jsx                  # Root: sidebar, header, routes
├── App.css
├── Images/                  # Icons & logos (PNG)
│   ├── search.png
│   ├── images.png           # notifications icon
│   ├── money.png            # vault logo
│   ├── menu.png
│   ├── analytics.png
│   ├── credit-card.png
│   ├── profile.png
│   ├── app.png
│   ├── spotify.png
│   ├── gas-pump.png
│   ├── bank.png
│   ├── bread.png
│   ├── supermarket.png
│   └── ...
└── pages/
    ├── 1-week.jsx           # Week stats
    ├── 1-month.jsx          # Month stats
    ├── 3-month.jsx          # 3-month stats
    ├── 1-year.jsx           # Year stats
    ├── linechart.jsx        # Cash flow chart
    ├── piechart.jsx         # Spending chart
    ├── SavingsGoal.jsx      # Savings goal row
    ├── RecentTransactions.jsx
    ├── Analytics.jsx
    ├── Cards.jsx
    ├── Transactions.jsx
    ├── Search.jsx
    ├── Notifications.jsx
    ├── Profile.jsx
    └── Login.jsx
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- A modern browser

### Install

```bash
git clone <your-repo-url>
cd vault
npm install
```

### Run locally

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

---

## 🧭 Routes

| Path | Page | Layout |
|---|---|---|
| `/` | Dashboard (Week view) | Sidebar + header |
| `/week` | Dashboard (Week view) | Sidebar + header |
| `/OneMonth` | Dashboard (1M view) | Sidebar + header |
| `/ThreeMonth` | Dashboard (3M view) | Sidebar + header |
| `/OneYear` | Dashboard (1Y view) | Sidebar + header |
| `/Analytics` | Analytics | Sidebar + header |
| `/PaymentT` | Cards | Sidebar + header |
| `/Actions` | Transactions | Sidebar + header |
| `/Search` | Search | Sidebar + header |
| `/Notifications` | Notifications | Sidebar + header |
| `/Profile` | Profile | Sidebar + header |
| `/login` | Login | Standalone (no sidebar) |

> **Note:** Route paths are case-sensitive. Use `/OneMonth`, not `/Onemonth`.

---

## 🎨 Design System

The UI uses a consistent dark palette across all pages:

| Token | Value | Usage |
|---|---|---|
| Page background | `#07070F` / `gray-950` | App shell |
| Card surface | `#0D0D1C` | Cards, panels |
| Inner surface | `#111124` | Inputs, pill bars |
| Active pill | `#1F1F33` | Selected filter/tab |
| Muted text | `#B8B8B8` | Secondary labels |
| Green (income/success) | `#34d399` | Positive amounts, CTAs |
| Red (expense) | `#f43f5e` | Negative amounts, alerts |
| Blue | `#3b82f6` | Transfers, info |
| Purple | `#a855f7` | Subscriptions, goals |
| Amber | `#f59e0b` | Warnings |

**Reusable patterns:**

- Pill selectors (`bg-[#111124]` container, `#1F1F33` active) — used for time ranges, filters, tabs
- Card headers with `text-white font-bold` title + `text-[#B8B8B8]` subtitle
- Row hover: `hover:bg-[#141428]`
- Rounded corners: `rounded-xl` throughout

---

## 🧩 State Management

No global state library. Each page owns its local state with `useState`:

- **Search** — `query` string, list filtered via `.filter()` + `.toLowerCase()`
- **Notifications** — `notifications` array + `activeFilter`; `unreadCount` and `visible` are derived on every render
- **Profile** — `activeTab` for tab switching
- **Login** — `email`, `password`, `showPassword`, `error`, `loading`

**Principle:** store the minimum, derive the rest. Never duplicate derived values in state.

---

## 🔌 Connecting Real Bank Accounts (Optional)

The current "Linked Accounts" section is **static demo data**. To connect real bank cards, you need a financial data aggregator — you cannot safely collect raw card numbers in the frontend.

### Recommended: Plaid (US / Canada / UK / Europe only)

1. Create a [Plaid](https://plaid.com) account and get `client_id` + `secret` (start with **Sandbox**)
2. Build a small backend endpoint that creates a `link_token`
3. Install the React library:

   ```bash
   npm install react-plaid-link
   ```

4. Use `usePlaidLink` in a "Connect bank" button:

   ```jsx
   import { usePlaidLink } from 'react-plaid-link';

   const { open, ready } = usePlaidLink({
     token: linkTokenFromBackend,
     onSuccess: (publicToken) => sendToBackend(publicToken),
   });
   ```

5. Backend exchanges `public_token` → `access_token`, then pulls `/accounts/get` and `/transactions/sync`

**Cost:** Sandbox is free; production charges per connection (~$1/connection) and per account/month for transactions (~$0.25).

### For Asia

Plaid does **not** support Asian bank connections. Use regional providers instead:

- **Finverse** — Hong Kong, Singapore, Philippines, Vietnam (40+ banks)
- **Salt Edge** — 5,000+ institutions across 50+ countries

> ⚠️ **Never** ask users to type bank card numbers or online banking passwords into your own forms. All credentials are handled by the provider's official OAuth/Link flow.

---

## 🔒 Security Notes

- This project is a **frontend demo**. There is no real authentication, no backend, and no persistent storage.
- The Login page simulates auth with a `setTimeout`. Replace with a real API call + session/token handling before deploying.
- All financial data is hard-coded in `App.jsx` and page files.
- Before production: add HTTPS, a backend, secure token storage, and compliance review (PCI-DSS if handling card data, local financial regulations for account aggregation).

---

## 🗺️ Roadmap

- [ ] Real authentication (backend + JWT/session)
- [ ] Persistent data layer (database instead of hard-coded arrays)
- [ ] Live charts wired to real period data
- [ ] Plaid / Finverse integration for linked accounts
- [ ] Mobile responsive layout (sidebar collapse)
- [ ] Dark/light theme toggle
- [ ] Export transactions to CSV
- [ ] Unit tests for filter/derive logic

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Commit your changes (`git commit -m 'Add my feature'`)
4. Push and open a Pull Request

Please keep new pages consistent with the existing dark theme and card patterns.

---

## 📄 License

MIT — see `LICENSE` for details.

---

## 🙏 Acknowledgements

- Icons and images from the project's `Images/` folder
- Design inspired by modern fintech dashboards
- Built with [React](https://react.dev), [React Router](https://reactrouter.com), and [Tailwind CSS](https://tailwindcss.com)