import React from 'react'

const TaskBox = ({data}) => {
  // Function to calculate task counts dynamically
  const calculateTaskCounts = (tasks) => {
    if (!tasks || !Array.isArray(tasks)) return { new: 0, completed: 0, active: 0, failed: 0 };
    
    try {
      return tasks.reduce((counts, task) => {
        // Skip invalid task objects
        if (!task || typeof task !== 'object') return counts;
        
        if (task.status === "new" || task.newTask) counts.new++;
        else if (task.status === "completed" || task.completed) counts.completed++;
        else if (task.status === "active" || task.active) counts.active++;
        else if (task.status === "failed" || task.failed) counts.failed++;
        return counts;
      }, { new: 0, completed: 0, active: 0, failed: 0 });
    } catch (error) {
      console.error("Error calculating task counts:", error);
      return { new: 0, completed: 0, active: 0, failed: 0 };
    }
  };

  // Check if data exists
  if (!data || !data.tasks) {
    return (
      <div className='flex screen mt-10 justify-between gap-5'>
        <div className='rounded-xl py-6 px-9 w-[45%] bg-red-500'>
          <h2 className='text-3xl font-semibold'>0</h2>
          <h3 className='text-xl font-medium'>New Task</h3>
        </div>
        <div className='rounded-xl py-6 px-9 w-[45%] bg-blue-500'>
          <h2 className='text-3xl font-semibold'>0</h2>
          <h3 className='text-xl font-medium'>Completed Task</h3>
        </div>
        <div className='rounded-xl py-6 px-9 w-[45%] bg-green-500'>
          <h2 className='text-3xl font-semibold'>0</h2>
          <h3 className='text-xl font-medium'>Accepted Task</h3>
        </div>
        <div className='rounded-xl py-6 px-9 w-[45%] bg-violet-600'>
          <h2 className='text-3xl font-semibold'>0</h2>
          <h3 className='text-xl font-medium'>Failed Task</h3>
        </div>
      </div>
    );
  }

  const taskCounts = calculateTaskCounts(data.tasks);

  return (
    <div className='flex screen mt-10 justify-between gap-5'>
      <div className='rounded-xl py-6 px-9 w-[45%] bg-red-500'>
        <h2 className='text-3xl font-semibold'>{taskCounts.new}</h2>
        <h3 className='text-xl font-medium'>New Task</h3>
      </div>
      <div className='rounded-xl py-6 px-9 w-[45%] bg-blue-500'>
        <h2 className='text-3xl font-semibold'>{taskCounts.completed}</h2>
        <h3 className='text-xl font-medium'>Completed Task</h3>
      </div>
      <div className='rounded-xl py-6 px-9 w-[45%] bg-green-500'>
        <h2 className='text-3xl font-semibold'>{taskCounts.active}</h2>
        <h3 className='text-xl font-medium'>Accepted Task</h3>
      </div>
      <div className='rounded-xl py-6 px-9 w-[45%] bg-violet-600'>
        <h2 className='text-3xl font-semibold'>{taskCounts.failed}</h2>
        <h3 className='text-xl font-medium'>Failed Task</h3>
      </div>
    </div>
  )
}

export default TaskBox
