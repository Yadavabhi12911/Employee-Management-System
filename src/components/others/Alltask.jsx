import React from "react";

const Alltask = ({ employees }) => {
  // Check if data exists
  if (!employees || employees.length === 0) {
    return (
      <div className="bg-[#1C1C1C] p-5 mt-5 rounded">
        <div className="text-center text-gray-400">
          <h2 className="text-xl mb-2">No employee data available</h2>
          <p>Please check if the system is properly initialized.</p>
        </div>
      </div>
    );
  }

  return (
    <div id="allTaskList" className="bg-[#1C1C1C] p-5 mt-5 rounded">
      <div className="bg-gray-900 py-2 px-4 flex justify-between rounded mb-2">
        <h2 className=" text-lg font-medium w-1/5  text-white ">
          Employee Name
        </h2>
        <h3 className=" text-lg font-medium w-1/5  text-white "> New Task</h3>
        <h5 className=" text-lg font-medium w-1/5  text-white ">
          {" "}
          Active Task
        </h5>
        <h5 className=" text-lg font-medium w-1/5  text-white ">
          {" "}
          Completed Task
        </h5>
        <h5 className=" text-lg font-medium w-1/5  text-white ">Failed Task</h5>
      </div>

      <div className="">
        {employees.map(function (elem, idx) {
          // Skip invalid employee objects
          if (!elem || typeof elem !== "object") {
            console.warn("Invalid employee object at index:", idx, elem);
            return null;
          }

          return (
            <div
              key={idx}
              className=" border-2 border-gray-800 py-2 px-4 flex justify-between rounded mb-2"
            >
              <h2 className=" text-lg font-medium w-1/5 !text-white">
                {elem.firstName || "Unknown"}
              </h2>
              <h3 className=" text-lg font-medium w-1/5 !text-blue-600">
                {" "}
                {elem.taskCountByType?.new || 0}
              </h3>
              <h5 className=" text-lg font-medium w-1/5 !text-yellow-400">
                {elem.taskCountByType?.active || 0}
              </h5>
              <h5 className=" text-lg font-medium w-1/5 !text-green-400">
                {elem.taskCountByType?.completed || 0}
              </h5>
              <h5 className=" text-lg font-medium w-1/5  !text-red-400 ">
                {elem.taskCountByType?.failed || 0}
              </h5>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Alltask;
