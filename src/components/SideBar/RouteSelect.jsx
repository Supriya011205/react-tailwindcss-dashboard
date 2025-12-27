import React from 'react'

export const RouteSelect = () => {
  return (
    <div className='space-y-4'>
        <Route selected={true} icon='./dashboard.svg' title='Dashboard' />
        <Route selected={false} icon='./projects.svg' title='Projects' />
        <Route selected={false} icon='./tasks.svg' title='Tasks' />
        <Route selected={false} icon='./calendar.svg' title='Calendar' />
        <Route selected={false} icon='./reports.svg' title='Reports' />
        <Route selected={false} icon='./settings.svg' title='Settings' />
        <Route selected={false} icon='./help.svg' title='Help' />
    </div>
  );
};


const Route = ({selected, icon, title}) => {
    return (
        <button className={`flex items-center justify-start gap-2 w-full rounded px-2 py-1.5 text-sm transition-[box-shadow,background-color,color] 
            ${selected ? 'bg-white text-stone-950 shadow': 'hover:bg-stone200 bg-transparent text-stone-500 shadow-none'}`}>
                <img className={selected ? 'fill-teal-200' : ''} src={icon} alt={title} />
                <span>{title}</span>
            </button>
    );
};