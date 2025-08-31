import React, { useState } from 'react'
import { updateTaskStatus } from '../../utils/localStorage'

const FailedTask = ({data, employeeId, taskIndex, onTaskUpdate}) => {
  const [isUpdating, setIsUpdating] = useState(false);
  
  // Validate required props
  if (!data || !employeeId || taskIndex === undefined) {
    console.error('FailedTask: Missing required props', { data, employeeId, taskIndex });
    return null;
  }

  const handleRetryTask = async () => {
    if (isUpdating) return; // Prevent double-clicks
    
    setIsUpdating(true);
    try {
      if (updateTaskStatus(employeeId, taskIndex, "new")) {
        // Call the callback to update the UI instead of reloading
        if (onTaskUpdate) {
          onTaskUpdate();
        }
      } else {
        alert("Failed to update task status. Please try again.");
      }
    } catch (error) {
      console.error("Error retrying task:", error);
      alert("An error occurred while retrying the task.");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
     <div className=" flex-shrink-0 h-full w-[300px] bg-red-600 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
        <div className="flex justify-between text-sm items-center">
          <h3 className="bg-red-800 text-white px-3 py-1 rounded text-xs font-medium">{data.category}</h3>
          <h4 className="text-sm text-gray-200 font-medium">{data.date}</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold text-white">{data.title}</h2>
        <p className="text-sm mt-2 text-gray-100"> {data.description}</p>
        <div className='mt-2'>
            <button 
              onClick={handleRetryTask}
              disabled={isUpdating}
              className={`w-full py-1 px-2 text-sm text-white rounded transition-colors ${
                isUpdating 
                  ? 'bg-red-400 cursor-not-allowed' 
                  : 'bg-red-700 hover:bg-red-800'
              }`}
            >
              {isUpdating ? 'Retrying...' : 'Retry Task'}
            </button>
        </div>
      </div>
  )
}

export default FailedTask
