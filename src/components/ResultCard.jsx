import React from 'react'

const ResultCard = ({score = 80}) => {
  return (
    <div className='w-full md:w-[24rem] md:h-[36rem] p-6 md:p-5 rounded-b-4xl md:rounded-4xl bg-gradient-to-b from-purple-700 to-blue-800 flex flex-col justify-around items-center'>
      <h2 className='text-white text-2xl'>Your Result</h2>
      <div className='w-40 h-40 md:w-[14rem] md:h-[14rem] bg-gradient-to-b from-blue-900 to-blue-800 rounded-full flex flex-col justify-center items-center gap-3 shadow'>
        <p className='text-white text-6xl md:text-7xl'>{score}</p>
        <p className='text-white text-base md:text-lg'>of 100</p>
      </div>
      <h3 className='text-white text-2xl md:text-3xl'>Great</h3>
      <p className='text-gray-300 text-center text-base md:text-xl ml-5 mr-5'>You scored higher than 65% of the people who took these tests</p>
    </div>
  )
}

export default ResultCard
