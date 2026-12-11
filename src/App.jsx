import './App.css';
import {
  Link,
  NavLink,
  Routes,
  Route,
  useNavigate,
  useLocation 
} from "react-router";
import searchicon from './Images/search.png';
import noti from './Images/images.png';
import vault from './Images/money.png';
import dash from './Images/menu.png';
import analyze from './Images/analytics.png';
import card from './Images/credit-card.png';
import darrow from './Images/receipt.png';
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
import Analytics from './pages/Analytics.jsx';
import PaymentT from './pages/Cards.jsx';
import Actions from './pages/Transactions.jsx';
import Profile from './pages/Profile.jsx';
import Search from './pages/Search.jsx';
import Notifications from './pages/Notifications.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import PatternWaves from './components/Backgound.jsx';
import StrokeText from './components/StrokeText.jsx';


const navClass = ({ isActive }) =>
  `px-4 py-1 rounded-lg font-semibold transition-colors duration-300 ease-out ${
    isActive
      ? 'bg-[#34d399] text-black font-bold'
      : 'text-[#B8B8B8] hover:text-black hover:bg-[#34d399]'
  }`;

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
const dataByPeriod = {
  week: {
    netm: "8,429",
    netsub: "1.2",
    monthm: "3,900",
    monthsub: "420",
    totalm: "3,210",
    totalsub: "4.2",
    savingsm: "53",
    savingssub: "3",
    savingstarget: "50",
  },
  onemonth: {
    netm: "16,983",
    netsub: "2.1",
    monthm: "6,840",
    monthsub: "310",
    totalm: "3,210",
    totalsub: "2.8",
    savingsm: "53",
    savingssub: "5",
    savingstarget: "50",
  },
  threemonth: {
    netm: "81,500",
    netsub: "3.4",
    monthm: "19,200",
    monthsub: "980",
    totalm: "9,800",
    totalsub: "6.1",
    savingsm: "49",
    savingssub: "4",
    savingstarget: "50",
  },
  oneyear: {
    netm: "76,000",
    netsub: "8.7",
    monthm: "78,000",
    monthsub: "5,200",
    totalm: "41,000",
    totalsub: "9.3",
    savingsm: "47",
    savingssub: "2",
    savingstarget: "50",
  },
};

function DashTop(){
  return(<>
  <header className='bg-[#07070F] h-20 px-8 flex items-center justify-between border-b border-gray-800 '>
          <div>
            <h3 className='text-white font-bold'>Good morning, User</h3>
          </div>
          <div className='flex items-center gap-5 ml-140 bg-[#111124] h-10 w-fit rounded-xl text-sm font-bold'>
           
            <NavLink to="/" className={({ isActive }) => isActive ? "bg-[#1F1F33] text-white px-4 py-1.5 rounded-lg " : "text-[#B8B8B8] px-3 py-1.5 rounded-lg hover:text-white"}>1W</NavLink>
            <NavLink to="/OneMonth" className={({ isActive }) => isActive ? "bg-[#1F1F33] text-white px-4 py-1.5 rounded-lg" : "text-[#B8B8B8] px-3 py-1.5 rounded-lg hover:text-white"}>1M</NavLink>
            <NavLink to="/ThreeMonth" className={({ isActive }) => isActive ? "bg-[#1F1F33] text-white px-4 py-1.5 rounded-lg" : "text-[#B8B8B8] px-3 py-1.5 rounded-lg hover:text-white"}>3M</NavLink>
            <NavLink to="/OneYear" className={({ isActive }) => isActive ? "bg-[#1F1F33] text-white px-4 py-1.5 rounded-lg" : "text-[#B8B8B8] px-3 py-1.5 rounded-lg hover:text-white"}>1Y</NavLink>
            
          </div>
          <div className='flex items-center gap-4'>
            <Link to='Search'> <img src={searchicon} alt="Search " className='size-8 bg-[#111124] rounded-xl' /></Link>
            <Link to='Notifications'>  <img src={noti} alt="Notifications" className='size-8 bg-[#111124] rounded-xl' /></Link>
            <Link to='Profile'><img src={prof} alt="Profile" className='size-10 bg-[#111124] rounded-full' /></Link>
            <Link to='/Login' className="bg-[#34d399] text-[#07070F] font-bold text-sm px-4 py-2 rounded-xl hover:bg-[#2bc48a]">Log in</Link>
          </div>
        </header>
  </>);
}


function DashboardPage(){
  return(<>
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
      <span className='pt-4 text-[#B8B8B8] text-md'>Last 4 operations</span>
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
          
  </>);
}

function App() {
  return (
    <div className='min-h-screen bg-gray-950 isolate'>
      {/* FULL-PAGE BACKGROUND */}
      <div className='fixed inset-0 -z-10 pointer-events-none'>
       <PatternWaves
    preset="silk"
    color="#0bda0e"
    backgroundColor="#120f17"
    fade="edges"
    interactive
    cursorSize={50}
    cursorStrength={0.6}
    pattern="dot"
    wave="silk"
    spacing={9}
    markSize={0.95}
    depth={0.95}
    light={0}
    shine={0.8}
    contrast={1.2}
    speed={1.35}
    scale={1}
    direction={20}
    opacity={1}
    fadeSize={0.5}
    characters=".:-=+*#%@"
    intro
    paused={false}/>
      </div>
      
      {/* FIXED SIDEBAR */}
      <nav className='fixed top-0 left-0 h-[425px] w-[260px] bg-[#0D0D1C] overflow-y-auto'>
        <div className='p-7 flex items-center gap-2'>
          <Link to='/'><img src={vault} alt="Vault" className='size-12 bg-[#0D0D1C]' /></Link>
          <h1 className='text-white font-bold text-xl'><StrokeText
            text="Vault"
            strokeColor="#A78BFA"
            strokeStyle="solid"
            strokeWidth={0.4}
            dashLength={10}
            drawDuration={3.6}
            fillDelay={0.2}
            stagger={0.05}
            ease="power2.out"
            trigger="mount"
            fillMode="wipe"
            wipeFrom="left"
            fontSize={35}
            fontWeight={800}
            letterSpacing={2}
            marching={false}
            hoverRedraw
            shadow={false}
            fontFamily="inherit"
            reverse={false}
          /></h1>
        </div>

        <div className='flex flex-col gap-4 pl-7'>
          <h2 className='text-[#B8B8B8] text-xs font-semibold tracking-wider mb-1 pl-2'>OVERVIEW</h2>
          <div className='flex items-center gap-3'>
            <img src={dash} alt="" className='size-7 bg-[#0D0D1C] rounded-md border border-white bg-white' />
            <NavLink to='/' className={navClass}>Dashboard</NavLink>
          </div>
          <div className='flex items-center gap-3'>
            <img src={analyze} alt="" className='size-7 bg-[#0D0D1C] rounded-md border border-white bg-white' />
            <NavLink to='/Analytics' className={navClass}>Analytics</NavLink>
          </div>
          <div className='flex items-center gap-3'>
            <img src={card} alt="" className='size-7 rounded-md border border-white bg-white' />
            <NavLink to='/PaymentT' className={navClass}>Cards</NavLink>
          </div>
          <div>
            
          </div>
          <div>
            <h5 className='text-[#B8B8B8] text-xs tracking-wider font-semibold mb-5 pt-4'>FINANCE</h5>
            <div className='flex items-center gap-3'>
              <img src={darrow} alt="" className='bg-[#0D0D1C] bg-white size-7 rounded-md border border-white' />
              <NavLink to='/Actions' className={navClass}>Transactions</NavLink>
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

        <DashTop/>
      
        {/* PAGE CONTENT */}
        <main className='p-5'>
          <Routes>
            <Route path="/" element={<><Week {...dataByPeriod.week}/> <DashboardPage/> </> }/>
            <Route path="/Week" element={<><Week {...dataByPeriod.week}/> <DashboardPage/> </> }/>
            <Route path="/OneMonth" element={<><OneMonth {...dataByPeriod.onemonth}/> <DashboardPage/> </> } />
            <Route path="/ThreeMonth" element={<><ThreeMonth {...dataByPeriod.threemonth}/> <DashboardPage/> </> } />
            <Route path="/OneYear" element={<><OneYear {...dataByPeriod.oneyear}/> <DashboardPage/> </> } />
            <Route path="/Analytics" element={<Analytics />} />
            <Route path="/PaymentT" element={<PaymentT />} />
            <Route path="/Actions" element={<Actions />} />
            <Route path="/Search" element={<Search />} />
            <Route path="/Profile" element={<Profile />} />
            <Route path="/Notifications" element={<Notifications />} />
            <Route path="/Login" element={<Login/>}/>
            <Route path="/Signup" element={<Signup />} />
          </Routes>
          
          

        </main>
      </div>
    </div>
    
  )
}

export default App