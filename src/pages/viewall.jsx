import { NavLink } from "react-router";
import RecentTransactions from './RecentTransactions.jsx';

import appstore from '../Images/app.png';
import card from '../Images/credit-card.png';
import spotify from '../Images/spotify.png';
import gas from '../Images/gas-pump.png';
import bank from '../Images/bank.png';
import bakery from '../Images/bread.png';
import supermark from '../Images/supermarket.png';
import insta from '../Images/instagram.png';
import whatsapp from '../Images/social.png';
import youtube from '../Images/social(1).png';

const allTransactions = [
  { icon: appstore,  title: "Whole Foods Market", time: "Today 10:42 AM",     money: "-$86.40",  color: "#f43f5e" },
  { icon: card,      title: "Salary Deposit",     time: "Jan 29, 8:00 AM",     money: "+$5,900",  color: "#34d399" },
  { icon: spotify,   title: "Spotify Premium",    time: "Jan 28, 10:42 AM",    money: "-$9.99",   color: "#f43f5e" },
  { icon: gas,       title: "Shell Gas Station",  time: "Jan 28, 9:18 AM",     money: "-$54.20",  color: "#f43f5e" },
  { icon: insta,     title: "Instagram Ads",      time: "Jan 27, 6:20 PM",     money: "-$120.00", color: "#f43f5e" },
  { icon: whatsapp,  title: "WhatsApp Business",  time: "Jan 27, 11:05 AM",    money: "-$15.00",  color: "#f43f5e" },
  { icon: youtube,   title: "YouTube Premium",    time: "Jan 26, 8:45 AM",     money: "-$13.99",  color: "#f43f5e" },
  { icon: bank,      title: "Bank Transfer In",   time: "Jan 25, 2:10 PM",     money: "+$1,200",  color: "#34d399" },
  { icon: supermark, title: "Supermarket",        time: "Jan 25, 10:00 AM",    money: "-$142.30", color: "#f43f5e" },
  { icon: bakery,    title: "Bakery",             time: "Jan 24, 9:15 AM",     money: "-$8.50",   color: "#f43f5e" },
];

function View() {
  return (
    <div className='bg-[#0D0D1C] w-full max-w-[1300px] rounded-2xl pb-6'>
      {/* Header */}
      <div className='flex items-center justify-between px-5 pt-5'>
        <div className='flex items-center'><div>
            <h3 className='text-white font-bold tracking-wider text-xl'>
              All Transactions
            </h3>
            <span className='text-[#B8B8B8] text-sm'>
              {allTransactions.length} operations
            </span>
          </div>
        </div>
      </div>

      {/* List */}
      <div className='mt-4'>
        {allTransactions.map((t, i) => (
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
  );
}

export default View;