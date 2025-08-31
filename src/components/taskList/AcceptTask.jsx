import React, { useState } from 'react'
import { updateTaskStatus } from '../../utils/localStorage'

const AcceptTask = ({data, employeeId, taskIndex, onTaskUpdate}) => {
  const [isUpdating, setIsUpdating] = useState(false);
  
  // Validate required props
  if (!data || !employeeId || taskIndex === undefined) {
    console.error('AcceptTask: Missing required props', { data, employeeId, taskIndex });
    return null;
  }

  const handleMarkCompleted = async () => {
    if (isUpdating) return; // Prevent double-clicks
    
    setIsUpdating(true);
    try {
      if (updateTaskStatus(employeeId, taskIndex, "completed")) {
        // Call the callback to update the UI instead of reloading
        if (onTaskUpdate) {
          onTaskUpdate();
        }
      } else {
        alert("Failed to update task status. Please try again.");
      }
    } catch (error) {
      console.error("Error marking task as completed:", error);
      alert("An error occurred while updating the task.");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleMarkFailed = async () => {
    if (isUpdating) return; // Prevent double-clicks
    
    setIsUpdating(true);
    try {
      if (updateTaskStatus(employeeId, taskIndex, "failed")) {
        // Call the callback to update the UI instead of reloading
        if (onTaskUpdate) {
          onTaskUpdate();
        }
      } else {
        alert("Failed to update task status. Please try again.");
      }
    } catch (error) {
      console.error("Error marking task as failed:", error);
      alert("An error occurred while updating the task.");
    } finally {
      setIsUpdating(false);
    }
  };
  
  return (
      <div className=" flex-shrink-0 h-full w-[300px] bg-green-600 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
        <div className="flex justify-between text-sm items-center">
          <h3 className="bg-green-800 text-white px-3 py-1 rounded text-xs font-medium">{data.category}</h3>
          <h4 className="text-sm text-gray-200 font-medium">{data.date}</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold text-white">{data.title}</h2>
        <p className="text-sm mt-2 text-gray-100">{data.description}</p>

       <div className='flex justify-between mt-4'>
         <button 
           onClick={handleMarkCompleted}
           disabled={isUpdating}
           className={`py-1 px-2 text-sm text-white rounded transition-colors ${
             isUpdating 
               ? 'bg-green-400 cursor-not-allowed' 
               : 'bg-green-700 hover:bg-green-800'
           }`}
         >
           {isUpdating ? 'Updating...' : 'Mark as Completed'}
         </button>
        <button 
          onClick={handleMarkFailed}
          disabled={isUpdating}
          className={`py-1 px-2 text-sm text-white rounded transition-colors ${
            isUpdating 
              ? 'bg-red-400 cursor-not-allowed' 
              : 'bg-red-600 hover:bg-red-700'
          }`}
        >
          {isUpdating ? 'Updating...' : 'Mark as Failed'}
        </button>
       </div>
      </div>
  )
}

export default AcceptTask
