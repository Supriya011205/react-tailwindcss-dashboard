import React from 'react'

export const TopBar = () => {
  return (
    <div className='border-b pb-4 mt-2 mb-4 px-4 border-stone-300'>
        <div className='flex items-center justify-between p-0.5'>
            <div>
                <span className='text-lg font-bold  block'>Hello! Rebecca Roberts</span>
                <span className='text-xs font-semibold block text-stone-500'>Friday, 19 December 2025</span>
            </div>
            <button className='flex text-sm items-center gap-2 bg-stone-100 transition-colors  hover:bg-blue-400 px-3 py-1.5 rounded '>
                <img src='./notification-bell.svg' alt='notifications' className='size-4'/><span>Notifications</span>   
            </button>
        </div>
    </div>
  )
}
