import React, { useState, useEffect, useContext } from 'react'
import Header from '../others/Header'
import TaskBox from '../others/TaskBox.jsx'
import Task from '../taskList/Task.jsx'
import { getUpdatedEmployee } from '../../utils/localStorage'
import { AuthContext } from '../../context/AuthProvider'

const EmployeeDashboard = (props) => {
  const [employeeData, setEmployeeData] = useState(props.data);
  const authData = useContext(AuthContext);

  // Check if data exists
  if (!employeeData) {
    return (
      <div className='p-10 bg-[#1C1C1C] h-screen flex items-center justify-center'>
        <div className='text-center'>
          <h2 className='text-2xl text-gray-400 mb-4'>No user data available</h2>
          <p className='text-gray-500'>Please log in again</p>
        </div>
      </div>
    );
  }

  const handleTaskUpdate = () => {
    // Refresh employee data from localStorage and context
    const updatedData = getUpdatedEmployee(employeeData.employeeId);
    if (updatedData) {
      setEmployeeData(updatedData);
    }
    
    // Also refresh context data
    if (authData?.refreshData) {
      authData.refreshData();
    }
  };
  
  return (
    <div className='p-10 bg-[#1C1C1C] h-screen'>
     
    <Header changeduser={props.changedUser} data={employeeData}/>
    <TaskBox data={employeeData}/>
    <Task data={employeeData} onTaskUpdate={handleTaskUpdate}/>
    </div>
  )
}

export default EmployeeDashboard
