import React from "react";


const Header = (props) => {
  const handleLogOut = () => {
    localStorage.removeItem("loggedInUser");
   props.changeduser('')
   
  
  };



  // Check if data exists
  if (!props.data || !props.data.firstName) {
    return (
      <div>
        <div className="flex items-end justify-between">
          <h1 className="text-2xl font-medium">
            Hello <br />{" "}
            <span className="text-3xl font-semibold">User👋</span>
          </h1>
          <button
            onClick={handleLogOut}
            className="bg-red-600 text-lg font-medium text-white px-5 py-2 rounded-sm"
          >
            Log Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-end justify-between">
        <h1 className="text-2xl font-medium">
          Hello <br />{" "}
          <span className="text-3xl font-semibold">{props.data.firstName}👋</span>
        </h1>
        <button
          onClick={handleLogOut}
          className="bg-red-600 text-lg font-medium text-white px-5 py-2 rounded-sm"
        >
          Log Out
        </button>
      </div>
    </div>
  );
};

export default Header;
