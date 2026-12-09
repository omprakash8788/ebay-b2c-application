### Login 

### Navbar.tsx (1)
```
  <div className="flex items-center gap-6">
        <ImSearch onClick={()=>dispatch(setShowSearch(true))} className="w-5 h-5 cursor-pointer" />
        <div className="group relative">

          <!-- add Link -->
          <Link to="/login">
                <FaRegUserCircle className="w-5 h-5 cursor-pointer border-r-red-500 border-l-yellow-500 border-t-green-500 border-b-blue-500 border rounded-full" />
          </Link>
```

### Now Open --> Login.tsx

### Phase 1

```
import { useState } from "react";

const Login = () => {
  const [currentState, setCurrentState] = useState("Login"); // Sign Up Login
  return (
    <form className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800">
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="text-3xl">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>
      {currentState === "Login" ? (
        ""
      ) : (
        <input
          className="w-full px-3 py-2 border border-gray-800"
          type="text"
          placeholder="Name"
          required
        />
      )}

      <input
        className="w-full px-3 py-2 border border-gray-800"
        type="email"
        placeholder="Email"
        required
      />
      <input
        className="w-full px-3 py-2 border border-gray-800"
        type="password"
        placeholder="Password"
        required
      />
      <div className="w-full flex justify-between text-sm -mt-2">
        <p>Forgot your password</p>
        {currentState === "Login" ? (
          <p
            className="cursor-pointer"
            onClick={() => setCurrentState("Sign Up")}
          >
            Create Account
          </p>
        ) : (
          <p
            className="cursor-pointer"
            onClick={() => setCurrentState("Login")}
          >
            Login here
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;

```


