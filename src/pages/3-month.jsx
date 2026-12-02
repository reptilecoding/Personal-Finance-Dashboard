function threemonth({netm, netsub, monthm, monthsub, totalm, totalsub, savingsm, savingssub, savingstarget}){
    return(
        <div className='flex gap-4 '>
            <div className='bg-[#0D0D1C] w-[300px] h-[100px]  rounded-xl'>
              <h5 className='pl-5 pt-4 text-[10px] text-[#B8B8B8] tracking-wider'>NET WORTH</h5>
              <h2 className='pl-5 font-bold text-2xl text-white'>${netm}</h2>
              <h5 className='pl-5 pt-2 text-[10px] text-[#B8B8B8]'>+{netsub}% vs last quarter</h5>
            </div>
            <div className='bg-[#0D0D1C] w-[300px] h-[100px]  rounded-xl'>
              <h5 className='pl-5 pt-4 text-[10px] text-[#B8B8B8] tracking-wider'>MONTHLY INCOME</h5>
              <h2 className='pl-5 font-bold text-2xl text-white'>${monthm}</h2>
              <h5 className='pl-5 pt-2 text-[10px] text-[#B8B8B8]'>+{monthsub}$ vs last month</h5>
            </div>
            <div className='bg-[#0D0D1C] w-[300px] h-[100px]  rounded-xl'>
              <h5 className='pl-5 pt-4 text-[10px] text-[#B8B8B8] tracking-wider'>TOTAL SPENT</h5>
              <h2 className='pl-5 font-bold text-2xl text-white'>${totalm}</h2>
              <h5 className='pl-5 pt-2 text-[10px] text-[#B8B8B8]'>+{totalsub}% vs last month</h5>
            </div>
            <div className='bg-[#0D0D1C] w-[300px] h-[100px]  rounded-xl'>
              <h5 className='pl-5 pt-4 text-[10px] text-[#B8B8B8] tracking-wider'>SAVINGS RATE</h5>
              <h2 className='pl-5 font-bold text-2xl text-white'>{savingsm}%</h2>
              <h5 className='pl-5 pt-2 text-[10px] text-[#B8B8B8]'>+{savingssub}% target: {savingstarget}%</h5>
            </div>
          </div>
    )

};

export default threemonth;