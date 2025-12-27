import React from 'react'

export const AccountToggle = () => {
  return (
    <div className='border-b mb-4 mt-2 pb-4 border-stone-300'>
        <button className='flex p-0.5 hover:bg-stone-200 rounded transition-colors relative gap-2 w-full items-center'>
            <img src='./account.svg' alt='avatar' className='size-8 rounded shrink-0 fill-blue-300 shadow'/>
            <div className='text-start'>
                <span className='text-lg font-semibold italic block'>Rebecca Roberts</span>
                <span className='text-xs font-medium block text-stone-500'>rebecca48@gmail.com</span>
            </div>
            <img src='./chevron-expand.svg' alt='chevron' className='text-xs ml-auto shadow'/>
        </button>
  
    </div>
  );
};
