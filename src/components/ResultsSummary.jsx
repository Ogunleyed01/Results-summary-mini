import React from 'react'
import ResultCard from './ResultCard'
import SummaryList from './SummaryList'

const ResultsSummary = () => {
  return (
    <div className='flex flex-col md:flex-row w-full max-w-[48rem] md:h-[36rem] rounded-4xl bg-gray-50 shadow-xl shadow-blue-100'>
      <ResultCard />
      <SummaryList />
    </div>
  )
}

export default ResultsSummary
