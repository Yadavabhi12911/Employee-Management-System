import React, { useState, useEffect, useContext } from "react";
import Header from "../others/Header";
import CreateTask from "../others/CreateTask";
import Alltask from "../others/Alltask";
import { AuthContext } from "../../context/AuthProvider";

const AdminDashboard = (props) => {
  const [employees, setEmployees] = useState([]);
  const authData = useContext(AuthContext);

  useEffect(() => {
    if (authData?.employees) {
      setEmployees(authData.employees);
    }
  }, [authData?.employees]);

  // Create admin data for header
  const adminData = {
    firstName: "Admin"
  };

  const handleTaskUpdate = () => {
    // Refresh employee data from context
    if (authData?.refreshData) {
      authData.refreshData();
    }
  };

  return (
    <div id="adminDashboard" className="h-screen w-full p-7 bg-[#1C1C1C]">
      <Header data={adminData} changeduser={props.changedUser} />
     <CreateTask onTaskUpdate={handleTaskUpdate}/>
     <Alltask employees={employees}/>
    </div>
  );
};

export default AdminDashboard;
