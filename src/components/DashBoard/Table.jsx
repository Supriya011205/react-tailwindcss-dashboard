import React from 'react'

export const Table = () => {
  return (
    <div className='col-span-12 p-4 rounded border border-blue-100 shadow'>
      <div className='mb-4 flex items-center justify-between'>
        <h3 className='flex items-center font-medium gap-1.5'>Table</h3>
        <button className='text-sm text-blue-600 hover:underline'>View All</button>
      </div>
      <table className='w-full table-auto bg-gray-100 rounded'>
        <TableHeader />
        <tbody>
          <TableRow 
            id= 'PRJ-12' 
            title= 'Finish onboarding flow'
            project= 'Website Redesign'
            assignee= 'Ruby'
            priority= 'High'
            status= 'In Progress'
            due= '2025-12-22'
            points= '5'
            progress= '60'
            order= {1}
          />
          <TableRow 
            id= 'PRJ-15' 
            title= 'Design new logo'
            project= 'Brand Refresh'    
            assignee= 'Alex'
            priority= 'Medium'
            status= 'Not Started'
            due= '2025-11-15'
            points= '3'
            progress= '0'
            order= {2}
          />
          <TableRow 
            id= 'PRJ-18' 
            title= 'Implement authentication'
            project= 'API Development'
            assignee= 'Sam'
            priority= 'High'
            status= 'In Progress'
            due= '2025-12-10'
            points= '8'
            progress= '40'
            order= {3}
          />
          <TableRow 
            id= 'PRJ-20' 
            title= 'Set up database'  
            project= 'Backend Overhaul'
            assignee= 'Jamie'
            priority= 'Low'
            status= 'Completed'
            due= '2025-10-30'
            points= '5'
            progress= '100'
            order= {4}
          />
          <TableRow
            id= 'PRJ-22' 
            title= 'Create marketing plan'
            project= 'Product Launch'
            assignee= 'Taylor'
            priority= 'Medium'
            status= 'In Progress'
            due= '2025-11-25'
            points= '4'
            progress= '70'
            order= {5}
          />
        </tbody>
      </table>
    </div>
  )
}

const TableHeader = () => {
  return (
    <thead>
      <tr className='text-sm font-normal text-lime-500'>
        <th className="text-start p-2">ID</th>
        <th className="text-start p-2">Title</th>
        <th className="text-start p-2">Project</th>
        <th className="text-start p-2">Assignee</th>
        <th className="text-start p-2">Priority</th>
        <th className="text-start p-2">Status</th>
        <th className="text-start p-2">Due</th>
        <th className="text-start p-2">Points</th>
        <th className="text-start p-2">Progress</th>
        <th className="text-start p-2">Actions</th>
      </tr>
    </thead>
  );
};

const TableRow = ({id, title, project, assignee, priority, status, due, points, progress, order}) => {
  return (
    <tr className={order % 2 ? "bg-lime-200 text-sm" : "text-sm"}>
      <td className='p-2'>{id}</td>
      <td className='p-2'>{title}</td>
      <td className='p-2'>{project}</td>
      <td className='p-2'>{assignee}</td>
      <td className='p-2'>{priority}</td>
      <td className='p-2'>{status}</td>
      <td className='p-2'>{due}</td>
      <td className='p-2'>{points}</td>
      <td className='p-2'>{progress}</td>
      <td className="p-2">
        <div className="flex gap-2">
          <button className="text-sm text-blue-600">Edit</button>
          <button className="text-sm text-gray-600">Comment</button>
        </div>
      </td>
    </tr>
  );
};
