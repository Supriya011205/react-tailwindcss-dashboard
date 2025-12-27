import React from 'react'

export const StatCards = () => {
  return (
    <>
      <Card 
        title= 'Active Projects' 
        value= '8' 
        delta= ' +2' 
        deltaUp= 'true' 
        subtitle= 'In progress' 
      />
      <Card 
        title= 'Overdue Tasks' 
        value= '3' 
        delta= ' -1' 
        deltaUp= 'false'
        subtitle= 'Needs attention'
      />
      <Card 
        title= 'Tasks Completed (7d)' 
        value= '48' 
        delta= ' +12%' 
        deltaUp= 'true' 
        subtitle= 'This week' 
      />
      <Card 
        title= 'Sprint Velocity' 
        value= '45 SP' 
        delta= ' -5%' 
        deltaUp= 'false' 
        subtitle= 'Current sprint' 
      />
    </>
  )
}

const Card = ({title,value,delta,deltaUp, subtitle}) => {
  return (
    <div className='border-blue-100 border rounded-lg shadow p-4 flex flex-col justify-between col-span-3'>
      <div className='flex items-start justify-between'>
        <div>
          <h3 className='text-sm text-gray-500'>{title}</h3>
          <p className='text-3xl font-semibold'>{value}</p>
        </div>
        <span className={`text-sm font-medium px-2 py-1 rounded gap-1 ${deltaUp === 'true' ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'}`}>
          {deltaUp === 'true' ? '▲' : '▼'} {delta}
        </span>
      </div>
      <p className="text-xs text-gray-500 mt-2">{subtitle}</p>
    </div>
  )
}