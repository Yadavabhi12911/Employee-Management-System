import React, { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = ({ onTaskUpdate }) => {
  const [taskData, setTaskData] = useState({
    title: "",
    date: "",
    assignTo: "",
    category: "",
    description: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const authData = useContext(AuthContext);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTaskData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isSubmitting) return; // Prevent double submissions
    
    // Basic validation
    if (!taskData.title || !taskData.date || !taskData.assignTo || !taskData.category || !taskData.description) {
      alert("Please fill in all fields");
      return;
    }

    // Find the employee to assign the task to
    if (!authData?.employees || !Array.isArray(authData.employees)) {
      alert("Employee data not available. Please refresh the page.");
      return;
    }

    const employee = authData.employees.find(emp => 
      emp.firstName.toLowerCase() === taskData.assignTo.toLowerCase()
    );

    if (!employee) {
      alert("Employee not found. Please check the name.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Create new task
      const newTask = {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        status: "new",
        title: taskData.title,
        category: taskData.category,
        date: taskData.date,
        description: taskData.description
      };

      // Add task to employee
      const updatedEmployees = authData.employees.map(emp => {
        if (emp.employeeId === employee.employeeId) {
          return {
            ...emp,
            tasks: [...emp.tasks, newTask]
          };
        }
        return emp;
      });

      // Update localStorage
      localStorage.setItem("employees", JSON.stringify(updatedEmployees));
      
      // Reset form
      setTaskData({
        title: "",
        date: "",
        assignTo: "",
        category: "",
        description: ""
      });

      alert("Task created successfully!");
      
      // Call the callback to update the UI instead of reloading
      if (onTaskUpdate) {
        onTaskUpdate();
      }
    } catch (error) {
      console.error("Error saving task to localStorage:", error);
      alert("Error saving task. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-5 bg-[#1C1C1C] mt-7 rounded">
      <form onSubmit={handleSubmit} className="flex flex-wrap w-full items-start justify-between">
        <div className="w-1/2">
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Task Title</h3>
            <input
              name="title"
              value={taskData.title}
              onChange={handleInputChange}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 text-white"
              type="text"
              placeholder="Make a UI design"
            />
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
            <input
              name="date"
              value={taskData.date}
              onChange={handleInputChange}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent  border-[1px] border-gray-400 mb-4 text-white"
              type="date"
            />
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Assign To</h3>
            <input
              name="assignTo"
              value={taskData.assignTo}
              onChange={handleInputChange}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 text-white"
              type="text"
              placeholder="Employee name"
            />
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
            <input
              name="category"
              value={taskData.category}
              onChange={handleInputChange}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 text-white"
              type="text"
              placeholder="design dev etc"
            />
          </div>
        </div>

        <div className="w-2/5 flex flex-col items-start">
          <h3 className="text-sm text-gray-300 mb-0.5">Description</h3>
          <textarea
            name="description"
            value={taskData.description}
            onChange={handleInputChange}
            className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400 text-white"
          ></textarea>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className={`w-full py-3 px-5 rounded text-sm mt-4 text-white transition-colors ${
            isSubmitting 
              ? 'bg-emerald-400 cursor-not-allowed' 
              : 'bg-emerald-500 hover:bg-emerald-600'
          }`}
        >
          {isSubmitting ? 'Creating Task...' : 'Create Task'}
        </button>
      </form>
    </div>
  );
};

export default CreateTask;
