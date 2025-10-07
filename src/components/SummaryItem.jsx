import React from 'react'

const SummaryItem = ({ category, score, icon, color }) => {
  return (
    <div className={`flex justify-between w-full md:w-[19rem] h-[4rem] p-4 md:p-5 rounded-2xl items-center ${color}`}>
        <div className="flex items-center gap-2">
            <img src={icon} alt={category} className="w-5 h-5" />
            <span className="font-medium">{category}</span>
        </div>
        <p className="text-slate-700">
            <span className="font-bold">{score}</span>
            <span className="opacity-60"> / 100</span>
        </p>
    </div>
  )
}

export default SummaryItem
