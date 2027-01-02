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

### complete static code

```
import { useState } from "react";
import { FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const [currentState, setCurrentState] = useState("Login"); // Sign Up Login

  const onSubmitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };
  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto border-gray-200 rounded-2xl mt-14 gap-4 text-gray-800 border shadow-xl px-8 py-14"
    >
      <div className="inline-flex items-center gap-2 mb-2">
        <p className="text-3xl">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>
      {currentState === "Login" ? (
        ""
      ) : (
        <input
          className="w-full rounded px-3 py-2 border border-gray-400"
          type="text"
          placeholder="Name"
          required
        />
      )}

      <input
        className="w-full rounded px-3 py-2 border border-gray-400"
        type="email"
        placeholder="Email"
        required
      />
      <input
        className="w-full rounded border-gray-400 px-3 py-2 border"
        type="password"
        placeholder="Password"
        required
      />
      <div className="w-full flex justify-between text-sm -mt-2">
        {currentState === "Login" ? (
          <p className="text-blue-800 font-semibold">Forgot Password?</p>
        ) : (
          ""
        )}

        {currentState === "Login" ? (
          <p
            className="cursor-pointer font-semibold"
            onClick={() => setCurrentState("Sign Up")}
          >
            Create Account
          </p>
        ) : (
          <p
            className="cursor-pointer text-blue-800 font-semibold mt-1"
            onClick={() => setCurrentState("Login")}
          >
            Already have an account?
          </p>
        )}
      </div>
      <div className="w-full">
        {currentState === "Login" ? (
          <div className="flex flex-col items-center justify-center gap-3">
            <button className="bg-blue-700 w-full text-white px-3 py-3 rounded-full">
              Sign In
            </button>
            <div className="w-full items-center gap-5 flex">
              <hr className="border border-gray-200 w-1/2" /> or
              <hr className="border border-gray-200 w-1/2" />
            </div>

            <button className="border w-full flex items-center justify-center gap-2 px-4 py-3 rounded-full">
              {" "}
              <FaApple size={20} /> Sign in with Apple
            </button>

            <button className="border w-full flex items-center justify-center gap-2 px-4 py-3 rounded-full">
              {" "}
              <FcGoogle size={20} />
              Sign in with Google
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3">
            <button className="bg-blue-700 w-full text-white px-3 py-3 rounded-full">
              Sign Up
            </button>
            <div className="w-full items-center gap-5 flex">
              <hr className="border border-gray-200 w-1/2" /> or
              <hr className="border border-gray-200 w-1/2" />
            </div>

            <button className="border w-full flex items-center justify-center gap-2 px-4 py-3 rounded-full">
              {" "}
              <FaApple size={20} /> Sign in with Apple
            </button>

            <button className="border w-full flex items-center justify-center gap-2 px-4 py-3 rounded-full">
              {" "}
              <FcGoogle size={20} />
              Sign in with Google
            </button>
          </div>
        )}
      </div>
    </form>
  );
};

export default Login;


```


