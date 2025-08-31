import React from "react";


const Employees = [
  {
    firstName: "Aarav",
    employeeId: 1,
    email: "u@gmail.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        status: "new",
        title: "Set up project repository",
        category: "Development",
        date: "2025-08-22",
        description: "Initialize the repository with a README and basic structure."
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        status: "completed",
        title: "Design login page",
        category: "UI/UX",
        date: "2025-08-20",
        description: "Create the initial design for the login component."
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        status: "failed",
        title: "Integrate payment gateway",
        category: "Backend",
        date: "2025-08-21",
        description: "Attempted to implement Stripe API, but integration failed."
      }
    ],
    taskCountByType: {
      active: 1,
      completed: 1,
      failed: 1,
      new: 1
    }
  },
  {
    firstName: "Isha",
    employeeId: 2,
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        status: "completed",
        title: "Write unit tests for user model",
        category: "Testing",
        date: "2025-08-20",
        description: "Achieved 90% code coverage for user-related modules."
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        status: "active",
        title: "Implement user registration",
        category: "Frontend",
        date: "2025-08-22",
        description: "Build registration form and connect to backend API."
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        status: "failed",
        title: "Optimize database queries",
        category: "Database",
        date: "2025-08-21",
        description: "Failed to improve query performance, needs revision."
      }
    ],
    taskCountByType: {
      active: 1,
      completed: 1,
      failed: 1,
      new: 0
    }
  },
  {
    firstName: "Rohan",
    employeeId: 3,
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        status: "completed",
        title: "Deploy frontend on Vercel",
        category: "Deployment",
        date: "2025-08-19",
        description: "Successfully deployed the frontend application."
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        status: "new",
        title: "Configure CI/CD pipeline",
        category: "DevOps",
        date: "2025-08-23",
        description: "Set up GitHub Actions for continuous deployment."
      }
    ],
    taskCountByType: {
      active: 0,
      completed: 1,
      failed: 0,
      new: 1
    }
  },
  {
    firstName: "Sneha",
    employeeId: 4,
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        status: "new",
        title: "Research JWT authentication",
        category: "Security",
        date: "2025-08-24",
        description: "Explore pros and cons of JWT for the project."
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        status: "completed",
        title: "Fix login bug",
        category: "Bugfix",
        date: "2025-08-18",
        description: "Resolved the infinite redirect loop on login."
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        status: "completed",
        title: "Update API documentation",
        category: "Documentation",
        date: "2025-08-23",
        description: "Added new endpoints and updated usage examples."
      }
    ],
    taskCountByType: {
      active: 1,
      completed: 2,
      failed: 0,
      new: 1
    }
  },
  {
    firstName: "Vikram",
    employeeId: 5,
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        status: "completed",
        title: "Style dashboard page",
        category: "UI/UX",
        date: "2025-08-21",
        description: "Restyled the dashboard for a cleaner look."
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        status: "active",
        title: "Code review for team",
        category: "Collaboration",
        date: "2025-08-24",
        description: "Review open pull requests and give feedback."
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        status: "new",
        title: "Draft team retrospective",
        category: "Meetings",
        date: "2025-08-22",
        description: "Prepare agenda for sprint retrospective."
      }
    ],
    taskCountByType: {
      active: 1,
      completed: 1,
      failed: 0,
      new: 1
    }
  }
];





const Admin = [
  {
    email: "admin@example.com",
    password: "123",
  },
];



export const setLocalStorage = () => {
    try {
        localStorage.setItem("employees", JSON.stringify(Employees))
        localStorage.setItem("admin", JSON.stringify(Admin))
    } catch (error) {
        console.error("Error setting localStorage:", error)
        // If localStorage is full or corrupted, try to clear it and retry
        try {
            localStorage.clear()
            localStorage.setItem("employees", JSON.stringify(Employees))
            localStorage.setItem("admin", JSON.stringify(Admin))
        } catch (retryError) {
            console.error("Failed to set localStorage even after clearing:", retryError)
        }
    }
}
export const getLocalStorage = () => {
  try {
    const employees = JSON.parse(localStorage.getItem("employees") || "[]")
    const admin = JSON.parse(localStorage.getItem("admin") || "[]")
    
    return { employees, admin }
  } catch (error) {
    console.error("Error parsing localStorage data:", error)
    // Return default empty arrays if parsing fails
    return { employees: [], admin: [] }
  }
}

// Function to update task status
export const updateTaskStatus = (employeeId, taskIndex, newStatus) => {
  try {
    console.log(`Updating task status: Employee ${employeeId}, Task ${taskIndex}, New Status: ${newStatus}`);
    
    const employees = JSON.parse(localStorage.getItem("employees") || "[]");
    if (!employees || !Array.isArray(employees)) {
      console.error("No employees data found");
      return false;
    }
    
    const employee = employees.find(emp => emp.employeeId === employeeId);
    if (!employee) {
      console.error("Employee not found:", employeeId);
      return false;
    }
    
    if (!employee.tasks || !Array.isArray(employee.tasks)) {
      console.error("Employee has no tasks array");
      return false;
    }
    
    if (taskIndex < 0 || taskIndex >= employee.tasks.length) {
      console.error("Invalid task index:", taskIndex);
      return false;
    }
    
    console.log("Before update:", employee.tasks[taskIndex]);
    
    // Update the task status
    const task = employee.tasks[taskIndex];
    task.status = newStatus;
    task.active = newStatus === "active";
    task.newTask = newStatus === "new";
    task.completed = newStatus === "completed";
    task.failed = newStatus === "failed";
    
    // Update task counts
    updateTaskCounts(employee);
    
    console.log("After update:", employee.tasks[taskIndex]);
    console.log("Updated task counts:", employee.taskCountByType);
    
    localStorage.setItem("employees", JSON.stringify(employees));
    console.log("Task status updated successfully");
    return true;
  } catch (error) {
    console.error("Error updating task status:", error);
    return false;
  }
};

// Function to update task counts for an employee
export const updateTaskCounts = (employee) => {
  if (!employee || !employee.tasks) return;
  
  const counts = { active: 0, completed: 0, failed: 0, new: 0 };
  
  employee.tasks.forEach(task => {
    if (task.status === "new") counts.new++;
    else if (task.status === "completed") counts.completed++;
    else if (task.status === "active") counts.active++;
    else if (task.status === "failed") counts.failed++;
  });
  
  employee.taskCountByType = counts;
};

// Function to get updated employee data
export const getUpdatedEmployee = (employeeId) => {
  try {
    const employees = JSON.parse(localStorage.getItem("employees") || "[]");
    return employees.find(emp => emp.employeeId === employeeId);
  } catch (error) {
    console.error("Error getting updated employee:", error);
    return null;
  }
};

// Function to validate and repair localStorage data
export const validateAndRepairLocalStorage = () => {
  try {
    const employees = localStorage.getItem("employees");
    const admin = localStorage.getItem("admin");
    
    let needsRepair = false;
    
    // Check if data exists and is valid JSON
    if (!employees || !admin) {
      needsRepair = true;
    } else {
      try {
        JSON.parse(employees);
        JSON.parse(admin);
      } catch {
        needsRepair = true;
      }
    }
    
    if (needsRepair) {
      console.log("LocalStorage data corrupted, reinitializing...");
      setLocalStorage();
      return true;
    }
    
    return false;
  } catch (error) {
    console.error("Error validating localStorage:", error);
    setLocalStorage();
    return true;
  }
};









