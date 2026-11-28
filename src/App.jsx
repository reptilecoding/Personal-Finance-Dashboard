import './App.css';
import {
  Link,
  NavLink,
  Routes,
  Route
} from "react-router";
import searchicon from './Images/search.png';
import noti from './Images/images.png';
import vault from './Images/money.png';
import dash from './Images/menu.png';
import analyze from './Images/analytics.png';
import card from './Images/credit-card.png';
import darrow from './Images/double-arrow-vertical-symbol.png';
import prof from './Images/profile.png'
import appstore from './Images/app.png'
import spotify from './Images/spotify.png'
import arcade from './Images/arcade.png'
import bank from './Images/bank.png'
import bakery from './Images/bread.png'
import gas from './Images/gas-pump.png'
import insta from './Images/instagram.png'
import whatsapp from './Images/social.png'
import youtube from './Images/social(1).png'
import supermark from './Images/supermarket.png'
import Week from './pages/1-week.jsx';
import OneMonth from './pages/1-month.jsx';
import ThreeMonth from './pages/3-month.jsx';
import OneYear from './pages/1-year.jsx';
import Chart from './pages/linechart.jsx'
import Pie from "./pages/piechart.jsx"
import SavingsGoal from './pages/SavingsGoal.jsx';
import RecentTransactions from './pages/RecentTransactions.jsx';


const transactions = [
  {
    icon: appstore,
    title: "Whole Foods Market",
    time: "Today 10:42 AM",
    money: "-$86.40",
    color: "#f43f5e", // red — expense
  },
  {
    icon: card,
    title: "Salary Deposit",
    time: "Jan 29, 8:00 AM",
    money: "+$5,900",
    color: "#34d399", // green — income
  },
  {
    icon: spotify,
    title: "Spotify Premium",
    time: "Jan 28, 10:42 AM",
    money: "-$9.99",
    color: "#f43f5e",
  },
  {
    icon: gas,
    title: "Shell Gas Station",
    time: "Jan 28, 9:18 AM",
    money: "-$54.20",
    color: "#f43f5e",
  },
];


function App() {
  return (
    <div className='min-h-screen bg-gray-950'>
      {/* FIXED SIDEBAR */}
      <nav className='fixed top-0 left-0 h-[375px] w-[250px] bg-[#0D0D1C] overflow-y-auto'>
        <div className='p-7 flex items-center gap-2'>
          <img src={vault} alt="Vault" className='size-12 bg-[#0D0D1C]' />
          <h1 className='text-white font-bold text-xl'>Vault</h1>
        </div>

        <div className='flex flex-col gap-4 pl-7'>
          <h2 className='text-[#B8B8B8] text-xs font-semibold tracking-wider mb-1 pl-2'>OVERVIEW</h2>
          <div className='flex items-center gap-3'>
            <img src={dash} alt="" className='size-7 bg-[#0D0D1C] rounded-md border border-white bg-white' />
            <h6 className='text-[#B8B8B8]'>Dashboard</h6>
          </div>
          <div className='flex items-center gap-3'>
            <img src={analyze} alt="" className='size-7 bg-[#0D0D1C] rounded-md border border-white bg-white' />
            <h6 className='text-[#B8B8B8]'>Analytics</h6>
          </div>
          <div className='flex items-center gap-3'>
            <img src={card} alt="" className='size-7 rounded-md border border-white bg-white' />
            <h6 className='text-[#B8B8B8]'>Cards</h6>
          </div>

          <div>
            <h5 className='text-[#B8B8B8] text-xs tracking-wider font-semibold mb-5 pt-4'>FINANCE</h5>
            <div className='flex items-center gap-3'>
              <img src={darrow} alt="" className='bg-[#0D0D1C] bg-white size-7 rounded-md border border-white' />
              <h5 className='text-[#B8B8B8]'>Transactions</h5>
              <span className='ml-5 inline-flex items-center justify-center bg-[#FF486B] text-white text-xs font-medium px-2.5 py-0.5 rounded-full'>
                0
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* MAIN AREA (STARTS RIGHT AT THE SIDEBAR'S EDGE) */}
      <div className='ml-[250px]'>
        {/* TOP NAVIGATION BAR */}
        <header className='bg-[#07070F] h-20 px-8 flex items-center justify-between border-b border-gray-800'>
          <div>
            <h3 className='text-white font-bold'>Good morning, User</h3>
          </div>
          <div className='flex items-center pl-6 gap-8 ml-150 bg-[#111124] h-10 w-60 rounded-xl text-s font-bold'>
            <Link to="/Week" className='text-white '>1W</Link>
            <Link to='/OneMonth' className='text-white '>1M</Link>
            <Link to='/ThreeMonth' className='text-white '>3M</Link>
            <Link to='/OneYear' className='text-white '>1Y</Link> 
          </div>
          <div className='flex items-center gap-4'>
            <img src={searchicon} alt="Search " className='size-8 bg-[#111124] rounded-xl' />
            <img src={noti} alt="Notifications" className='size-8 bg-[#111124] rounded-xl' />
            <img src={prof} alt="Profile" className='size-10 bg-[#111124] rounded-full' />
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className='p-5'>
          <Routes>
            <Route path="/week" element={<Week />} />
            <Route path="/onemonth" element={<OneMonth />} />
            <Route path="/threemonth" element={<ThreeMonth />} />
            <Route path="/oneyear" element={<OneYear />} />
          </Routes>
          <div className='flex gap-4 '>
            <div className='bg-[#0D0D1C] w-[300px] h-[100px]  rounded-xl'>
              <h5 className='pl-5 pt-4 text-[10px] text-[#B8B8B8] tracking-wider'>NET WORTH</h5>
              <h2 className='pl-5 font-bold text-2xl text-white'>$0.000</h2>
              <h5 className='pl-5 pt-2 text-[10px] text-[#B8B8B8]'>+0% vs last quarter</h5>
            </div>
            <div className='bg-[#0D0D1C] w-[300px] h-[100px]  rounded-xl'>
              <h5 className='pl-5 pt-4 text-[10px] text-[#B8B8B8] tracking-wider'>MONTHLY INCOME</h5>
              <h2 className='pl-5 font-bold text-2xl text-white'>$0.000</h2>
              <h5 className='pl-5 pt-2 text-[10px] text-[#B8B8B8]'>+0$ vs last month</h5>
            </div>
            <div className='bg-[#0D0D1C] w-[300px] h-[100px]  rounded-xl'>
              <h5 className='pl-5 pt-4 text-[10px] text-[#B8B8B8] tracking-wider'>TOTAL SPENT</h5>
              <h2 className='pl-5 font-bold text-2xl text-white'>$0.000</h2>
              <h5 className='pl-5 pt-2 text-[10px] text-[#B8B8B8]'>+0% vs last month</h5>
            </div>
            <div className='bg-[#0D0D1C] w-[300px] h-[100px]  rounded-xl'>
              <h5 className='pl-5 pt-4 text-[10px] text-[#B8B8B8] tracking-wider'>SAVINGS RATE</h5>
              <h2 className='pl-5 font-bold text-2xl text-white'>0%</h2>
              <h5 className='pl-5 pt-2 text-[10px] text-[#B8B8B8]'>+0% target: 50%</h5>
            </div>
          </div>
          <div className='flex pt-5 gap-4'>
            <div className='bg-[#0D0D1C] w-[900px] h-[400px]  rounded-xl'>
              <div >
              <h5 className='text-white font-bold pl-5 pt-5 text-xl'>Cash Flow Overview</h5>
              <h5 className='text-[#B8B8B8] pl-5 text-sm'>Income vs Expenses - last 6 months</h5>
            </div>
            <div>
              <Chart />
            </div>
            </div>
            <div className='bg-[#0D0D1C] w-[350px] h-[400px]  rounded-xl'>
              <div className='pl-6 pt-5'>
                <h5 className='text-white font-bold text-l '>Spending</h5>
                <span className='text-[#B8B8B8] text-sm'>By category, Jan 2026</span>
              </div>
              
              <Pie />
            </div>
          </div>
          
          {/*Under The Charts*/}
        <div className='flex gap-9 mt-6'>
          <div className='bg-[#0D0D1C] w-[600px] h-[450px] rounded-xl'>
  <div className='flex items-center justify-between pl-5 pr-5 mt-5'>
    <div>
      <h3 className='pt-4 text-white font-bold tracking-wider text-xl'>Recent Transactions</h3>
      <span className='pt-4 text-[#B8B8B8] text-md'>Last 5 operations</span>
    </div>
    <button className='text-[#34d399] font-bold cursor-pointer'>View all</button>
  </div>

  <div>
    {transactions.map((t, i) => (
      <RecentTransactions
        key={i}
        icon={t.icon}
        title={t.title}
        time={t.time}
        money={t.money}
        color={t.color}
      />
    ))}
  </div>
</div>
          <div className='bg-[#0D0D1C] w-[600px] h-[450px] rounded-xl'>
  <div className='flex items-center justify-between pl-5 pr-5 mt-5'>
    <div>
      <h3 className='pt-4 text-white font-bold tracking-wider text-xl'>Savings Goals</h3>
      <span className='pt-4 text-[#B8B8B8] text-md'>4 active goals</span>
    </div>
    <button className='text-[#34d399] font-bold cursor-pointer'>+Add goal</button>
  </div>

           <div className='mt-6 flex flex-col gap-5'>
    <SavingsGoal
      color="#34d399"
      icon="🏠"
      title="New Apartment"
      saved="400"
      target="25,000"
      percent={72}
      eta="Est. June 2025"
    />
    <SavingsGoal
      color="#3b82f6"
      icon="✈️"
      title="Japan Trip"
      saved="200"
      target="8,000"
      percent={53}
      eta="Est. August 2025"
    />
    <SavingsGoal
      color="#a855f7"
      icon="📊"
      title="Investment Fund"
      saved="900"
      target="20,000"
      percent={45}
      eta="Est. Dec 2025"
    />
    <SavingsGoal
      color="#f59e0b"
      icon="🚗"
      title="New Car"
      saved="100"
      target="15,000"
      percent={8}
      eta="Est. Mar 2026"
    />
          </div>
          </div>
         </div>
          


        </main>
      </div>
    </div>
    
  )
}

export default App