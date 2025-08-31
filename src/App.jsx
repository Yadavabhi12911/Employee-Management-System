import { useContext, useState , useEffect} from "react";
import Login from "./components/auth/Login";
import AdminDashboard from "./components/dashboard/AdminDashboard";
import EmployeeDashboard from "./components/dashboard/EmployeeDashboard";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
  const authData = useContext(AuthContext);

  const [user, setUser] = useState(""); // will store role: "admin" | "employee"
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
   try {
     const logInUser = localStorage.getItem("loggedInUser")
     
     if(logInUser && logInUser.trim() !== ''){
      const userData = JSON.parse(logInUser)
      setUser(userData.role)
      if(userData.data) {
        setLoggedInUserData(userData.data)
      }
     }
   } catch (error) {
     console.error("Error parsing loggedInUser from localStorage:", error)
     // Clear invalid data
     localStorage.removeItem("loggedInUser")
   } finally {
     setIsLoading(false);
   }
  }, [])
  

  const handleLogin = ({ email, password }) => {
    const passwordStr = password.toString(); // normalize password

    if (email === "admin@example.com" && passwordStr === "123") {
      console.log("Admin is logged in");
      setUser("admin");
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
    } else if (authData && authData.employees) {
      const employee = authData.employees.find(
        (e) => email === e.email && passwordStr === e.password
      );
      if (employee) {
        console.log("Employee is logged in");
        setUser("employee");
        setLoggedInUserData(employee);
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "employee", data: employee })
        );
      } else {
        alert("Invalid credentials. Please check your email and password.");
      }
    } else {
      alert("System not initialized. Please refresh the page and try again.");
    }
  };

  // Show loading state while initializing
  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {!user && <Login handleLogin={handleLogin} />}

      {user === "admin" && <AdminDashboard  changedUser={setUser}/>}
      {user === "employee" && (
        <EmployeeDashboard data={loggedInUserData} changedUser={setUser} />
      )}
    </>
  );
};

export default App;
