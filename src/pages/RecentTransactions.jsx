function RecentTransactions({ color, icon, title, time, money }) {
  return (
    <div className="pt-4 pl-5 mt-5 pb-2 border-b border-gray-800 flex items-center justify-between">
      {/* Left: icon + name/time */}
      <div className="flex items-center gap-3">
        <img src={icon} alt="" className="size-8 bg-[#0D0D1C] rounded-xl" />
        <div className="flex flex-col">
          <h2 className="font-semibold text-white text-md">{title}</h2>
          <span className="text-[#B8B8B8] text-sm">{time}</span>
        </div>
      </div>

      {/* Right: amount, colored via prop */}
      <span className="font-bold pr-2" style={{ color }}>
        {money}
      </span>
    </div>
  );
}

export default RecentTransactions;