import React from 'react'
import SummaryItem from './SummaryItem'
import data from '../../public/data.json'
import reactionIcon from '../assets/images/icon-reaction.svg'
import memoryIcon from '../assets/images/icon-memory.svg'
import verbalIcon from '../assets/images/icon-verbal.svg'
import visualIcon from '../assets/images/icon-visual.svg'

const SummaryList = () => {
  const colors = [
  "bg-red-50 text-red-600",
  "bg-yellow-50 text-yellow-600",
  "bg-green-50 text-green-600",
  "bg-blue-50 text-blue-600"
  ];

  const categoryToIcon = {
    Reaction: reactionIcon,
    Memory: memoryIcon,
    Verbal: verbalIcon,
    Visual: visualIcon
  };

  return (
    <div className='w-full md:w-[24rem] md:h-[36rem] p-6 md:p-10 flex flex-col gap-4 md:gap-5'>
      <h2 className='text-xl'>Summary</h2>

      {data.map((item, idx) => (
        <SummaryItem
          key={item.category}
          {...item}
          icon={categoryToIcon[item.category]}
          color={colors[idx]}
        />
      ))}

      <button className='bg-gray-700 hover:bg-gray-500 text-white w-full md:w-[19rem] h-[3rem] rounded-3xl cursor-pointer'>Continue</button>
    </div>
  )
}

export default SummaryList
