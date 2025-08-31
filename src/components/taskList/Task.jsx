import React from "react";
import AcceptTask from "./AcceptTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask"
import NewTask from "./NewTask";

const Task = ({data, onTaskUpdate}) => {
  // Check if data and tasks exist
  if (!data || !data.tasks || data.tasks.length === 0) {
    return (
      <div className="h-[55%] w-full flex items-center justify-center mt-10">
        <p className="text-gray-400 text-lg">No tasks available</p>
      </div>
    );
  }

  return (
    <div
      id="taskItemsList"
      className="h-[55%] w-full overflow-x-auto flex items-center justify-start gap-5 flex-nowrap mt-10 py-5"
    >
    {data.tasks.map((elem, idx) => {
      // Skip invalid task objects
      if (!elem || typeof elem !== 'object') {
        console.warn('Invalid task object at index:', idx, elem);
        return null;
      }
      
      console.log('elem', elem)
      // Prioritize status field over boolean flags for consistency
      if(elem.status === "active"){
        return <AcceptTask key={idx} data={elem} employeeId={data.employeeId} taskIndex={idx} onTaskUpdate={onTaskUpdate}/>
      }else if(elem.status === "new"){
        return <NewTask key={idx} data={elem} employeeId={data.employeeId} taskIndex={idx} onTaskUpdate={onTaskUpdate}/>
      }else if(elem.status === "completed"){
        return <CompleteTask key={idx} data={elem} employeeId={data.employeeId} taskIndex={idx} onTaskUpdate={onTaskUpdate}/>
      }else if(elem.status === "failed"){
        return <FailedTask key={idx} data={elem} employeeId={data.employeeId} taskIndex={idx} onTaskUpdate={onTaskUpdate}/>
      }
      // Fallback to boolean flags if status is not set
      if(elem.active){
        return <AcceptTask key={idx} data={elem} employeeId={data.employeeId} taskIndex={idx} onTaskUpdate={onTaskUpdate}/>
      }else if(elem.newTask){
        return <NewTask key={idx} data={elem} employeeId={data.employeeId} taskIndex={idx} onTaskUpdate={onTaskUpdate}/>
      }else if(elem.completed){
        return <CompleteTask key={idx} data={elem} employeeId={data.employeeId} taskIndex={idx} onTaskUpdate={onTaskUpdate}/>
      }else if(elem.failed){
        return <FailedTask key={idx} data={elem} employeeId={data.employeeId} taskIndex={idx} onTaskUpdate={onTaskUpdate}/>
      }
      return null; // fallback for any unmatched tasks
    })}
    </div>
  );
};

export default Task;
