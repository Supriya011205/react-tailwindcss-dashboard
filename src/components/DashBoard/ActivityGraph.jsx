import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const data = [
  {
    name: 'Project A',
    started: 40,
    completed: 24
  },
  {
    name: 'Project B',
    started: 30,
    completed: 13
  },
  {
    name: 'Project C',
    started: 20,
    completed: 39
  },
  {
    name: 'Project D',
    started: 27,
    completed: 39
  },
  {
    name: 'Project E',
    started: 18,
    completed: 48
  },
  {
    name: 'Project F',
    started: 23,
    completed: 38
  },
  {
    name: 'Project G',
    started: 34,
    completed: 43
  },
  {
    name: 'Project H',
    started: 44,
    completed: 55
  }
];

export const ActivityGraph = () => {
  return (
    <div className='col-span-7 overflow-hidden rounded border border-blue-100 shadow'>
      <div className='p-4'>
        <h3 className='flex items-center font-medium gap-1.5'>
          <span><img src="/activity.svg" alt="Activity" className="size-5 mr-1" /></span>Activity - Tasks
        </h3>
      </div>
      <div className='h-70 px-4 '>
      <LineChart
        style={{ width: '100%', maxWidth: '700px', height: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
        responsive
        data={data}
        margin={{
          top: 5,
          right: 0,
          left: 0,
          bottom: 5,
        }}
        >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" padding={{left: 30, right: 30}}/>
        <YAxis width="auto" />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="completed" stroke="#8884d8" activeDot={{ r: 8 }} />
        <Line type="monotone" dataKey="started" stroke="#82ca9d" />
      </LineChart>
      </div>
    </div>
  )
}
