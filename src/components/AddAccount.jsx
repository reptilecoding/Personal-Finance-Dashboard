import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router';

function AddAccount() {
  const navigate = useNavigate();

  const [name, setName]       = useState('');
  const [type, setType]       = useState('Checking');
  const [bank, setBank]       = useState('');
  const [number, setNumber]   = useState('');
  const [balance, setBalance] = useState('');
  const [color, setColor]     = useState('#34d399');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !bank) return;

    const last4 = number.replace(/\D/g, '').slice(-4);

    // TODO: persist the new account here (localStorage, API, context…)
    console.log('New account:', {
      name,
      type,
      bank,
      last4,
      balance: Number(balance) || 0,
      color,
    });

    navigate('/PaymentT');
  };

  return (
    <div className='bg-[#0D0D1C] w-full max-w-[560px] rounded-2xl p-6 flex flex-col gap-4'>
      <div className='flex items-center gap-3'>
        <button
          type='button'
          onClick={() => navigate(-1)}
          className='text-[#B8B8B8] hover:text-white text-xl font-bold'
        >
          ←
        </button>
        <h3 className='text-white font-bold text-xl'>Add Account</h3>
      </div>

      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        <label className='flex flex-col gap-1'>
          <span className='text-[#B8B8B8] text-sm'>Account name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='e.g. Main Checking'
            className='bg-[#111124] text-white px-3 py-2 rounded-lg outline-none border border-transparent focus:border-[#34d399]'
          />
        </label>

        <div className='flex gap-3'>
          <label className='flex flex-col gap-1 flex-1'>
            <span className='text-[#B8B8B8] text-sm'>Type</span>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className='bg-[#111124] text-white px-3 py-2 rounded-lg outline-none border border-transparent focus:border-[#34d399]'
            >
              <option>Checking</option>
              <option>Savings</option>
              <option>Credit Card</option>
              <option>Investment</option>
            </select>
          </label>

          <label className='flex flex-col gap-1 flex-1'>
            <span className='text-[#B8B8B8] text-sm'>Color</span>
            <select
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className='bg-[#111124] text-white px-3 py-2 rounded-lg outline-none border border-transparent focus:border-[#34d399]'
            >
              <option value="#34d399">Green</option>
              <option value="#3b82f6">Blue</option>
              <option value="#a855f7">Purple</option>
              <option value="#f59e0b">Amber</option>
              <option value="#f43f5e">Rose</option>
            </select>
          </label>
        </div>

        <label className='flex flex-col gap-1'>
          <span className='text-[#B8B8B8] text-sm'>Bank</span>
          <input
            value={bank}
            onChange={(e) => setBank(e.target.value)}
            placeholder='e.g. Chase'
            className='bg-[#111124] text-white px-3 py-2 rounded-lg outline-none border border-transparent focus:border-[#34d399]'
          />
        </label>

        <div className='flex gap-3'>
          <label className='flex flex-col gap-1 flex-1'>
            <span className='text-[#B8B8B8] text-sm'>Card / Account number</span>
            <input
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder='•••• •••• •••• 1234'
              inputMode='numeric'
              className='bg-[#111124] text-white px-3 py-2 rounded-lg outline-none border border-transparent focus:border-[#34d399]'
            />
          </label>

          <label className='flex flex-col gap-1 w-36'>
            <span className='text-[#B8B8B8] text-sm'>Balance ($)</span>
            <input
              type='number'
              value={balance}
              onChange={(e) => setBalance(e.target.value)}
              placeholder='0'
              className='bg-[#111124] text-white px-3 py-2 rounded-lg outline-none border border-transparent focus:border-[#34d399]'
            />
          </label>
        </div>

        {/* Live preview swatch */}
        <div
          className='rounded-xl p-4 mt-2'
          style={{ backgroundColor: color }}
        >
          <p className='text-[#07070F] font-bold text-sm'>{type}</p>
          <p className='text-[#07070F] text-xs mt-1'>
            {bank || 'Bank'} · •••• {number.replace(/\D/g, '').slice(-4) || '0000'}
          </p>
          <p className='text-[#07070F] font-bold text-lg mt-3'>
            ${Number(balance || 0).toLocaleString()}
          </p>
        </div>

        <div className='flex justify-end gap-3 mt-2'>
          <button
            type='button'
            onClick={() => navigate(-1)}
            className='px-4 py-2 rounded-lg text-[#B8B8B8] hover:text-white'
          >
            Cancel
          </button>
          <Link
            type='submit'
            className='bg-[#34d399] text-[#07070F] font-bold px-4 py-2 rounded-lg hover:bg-[#2bc48a]'
            onClick={() => navigate(+1)}
          >
            Add account
          </Link>
        </div>
      </form>
    </div>
  );
}

export default AddAccount;