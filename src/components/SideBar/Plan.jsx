import React from 'react'

export const Plan = () => {
  return (
    <div className='flex sticky top-[calc(100vh-48px-16px)] h-12 flex-col border-t px-2 border-stone-300 justify-end text-xs'>
      <div className='flex items-center justify-between'>
        <div>
          <p className='font-bold'>Enterprise</p>
          <p className='text-stone-500'>Pay as you go</p>
        </div>
        <button className='px-2 py-1.5 font-medium rounded bg-stone-200 hover:bg-sky-200 transition-colors'>
          Upgrade
        </button>
      </div>
    </div>
  )
}
