import React, { useState } from "react";

const Login = ({handleLogin}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    
    handleLogin({email, password})

    setEmail("")
    setPassword("")
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="border-2 border-emerald-600 rounded-xl p-20 bg-gray-800 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Employee Management System</h1>
          <p className="text-gray-400">Please log in to continue</p>
        </div>
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col gap-4 items-center justify-center"
        >
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            required
            className="border-2 border-emerald-600 rounded-full py-3 px-5 text-white outline-none bg-transparent placeholder-gray-400 w-80"
            type="email"
            placeholder="Enter your email"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border-2 border-emerald-600 rounded-full py-3 px-5 text-white outline-none bg-transparent placeholder-gray-400 w-80"
            type="password"
            placeholder="Enter password"
          />

          <button className="mt-6 border-none bg-emerald-600 rounded-full py-3 px-8 text-white outline-none hover:bg-emerald-700 transition-colors font-medium">
            Log in
          </button>
          
          <div className="mt-4 text-center text-sm text-gray-400">
            <p>Admin: admin@example.com / 123</p>
            <p>Employee: u@gmail.com / 123</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
