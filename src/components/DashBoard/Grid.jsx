import React from 'react'
import { StatCards } from './StatCards'
import { ActivityGraph } from './ActivityGraph'
import PieChartWithCustomizedLabel from './TasksPieChart'
import { Table } from './Table'

export const Grid = () => {
  return (
    <div className='px-4 grid gap-3 grid-cols-12 '>
        <StatCards />
        <ActivityGraph />
        <PieChartWithCustomizedLabel />
        <Table />
    </div>
  )
}
