import { useState } from 'react';
import { useNavigate } from 'react-router';

function AddGoals() {
  const navigate = useNavigate();
  const [title, setTitle]   = useState('');
  const [icon, setIcon]     = useState('🎯');
  const [target, setTarget] = useState('');
  const [saved, setSaved]   = useState('');
  const [color, setColor]   = useState('#34d399');

  const handleSubmit = (e) => {
    e.preventDefault();
    const t = Number(target);
    const s = Number(saved) || 0;
    if (!title || !t) return;

    // TODO: persist the new goal here (localStorage, API, context…)
    console.log('New goal:', { title, icon, color, target: t, saved: s });

    navigate('/');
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
        <h3 className='text-white font-bold text-xl'>Add Savings Goal</h3>
      </div>

      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        <label className='flex flex-col gap-1'>
          <span className='text-[#B8B8B8] text-sm'>Goal name</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder='e.g. Vacation'
            className='bg-[#111124] text-white px-3 py-2 rounded-lg outline-none border border-transparent focus:border-[#34d399]'
          />
        </label>

        <div className='flex gap-3'>
          <label className='flex flex-col gap-1 w-24'>
            <span className='text-[#B8B8B8] text-sm'>Icon</span>
            <input
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              maxLength={2}
              className='bg-[#111124] text-white px-3 py-2 rounded-lg text-center outline-none border border-transparent focus:border-[#34d399]'
            />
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

        <div className='flex gap-3'>
          <label className='flex flex-col gap-1 flex-1'>
            <span className='text-[#B8B8B8] text-sm'>Target ($)</span>
            <input
              type='number'
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder='8000'
              className='bg-[#111124] text-white px-3 py-2 rounded-lg outline-none border border-transparent focus:border-[#34d399]'
            />
          </label>
          <label className='flex flex-col gap-1 flex-1'>
            <span className='text-[#B8B8B8] text-sm'>Saved ($)</span>
            <input
              type='number'
              value={saved}
              onChange={(e) => setSaved(e.target.value)}
              placeholder='0'
              className='bg-[#111124] text-white px-3 py-2 rounded-lg outline-none border border-transparent focus:border-[#34d399]'
            />
          </label>
        </div>

        <div className='flex justify-end gap-3 mt-2'>
          <button
            type='button'
            onClick={() => navigate(-1)}
            className='px-4 py-2 rounded-lg text-[#B8B8B8] hover:text-white'
          >
            Cancel
          </button>
          <button
            type='submit'
            className='bg-[#34d399] text-[#07070F] font-bold px-4 py-2 rounded-lg hover:bg-[#2bc48a]'
            onClick={() => navigate(-1)}
          >
            Add goal
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddGoals;