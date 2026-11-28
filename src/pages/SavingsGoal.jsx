function SavingsGoal({ color, icon, title, saved, target, percent, eta }) {
  return (
    <div className="pl-5 pr-5 pb-4">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <span
            className="size-3 rounded-sm inline-block"
            style={{ backgroundColor: color }}
          ></span>
          <h2 className="font-semibold text-white text-sm">
            {icon} {title}
          </h2>
        </div>
        <span className="text-[#B8B8B8] text-xs">
          <span className="text-white font-semibold">${saved}</span> / ${target}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-[#1F1F33] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${percent}%`, backgroundColor: color }}
        ></div>
      </div>

      <div className="flex justify-between mt-1">
        <span className="text-[#B8B8B8] text-[10px]">{percent}% complete</span>
        <span className="text-[#B8B8B8] text-[10px]">{eta}</span>
      </div>
    </div>
  );
}

export default SavingsGoal;