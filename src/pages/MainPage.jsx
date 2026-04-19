import { useLogin } from "../hooks/login.hooks";

const input_Design = `
  peer w-full border border-gray-300 rounded-lg px-4 pt-5 pb-2
  outline-none bg-white
  focus:border-blue-500 focus:ring-2 focus:ring-blue-100
  transition-all duration-200
`;

const label = `
  absolute left-4 text-gray-400 text-sm transition-all
  peer-placeholder-shown:top-3.5
  peer-placeholder-shown:text-base

  peer-focus:-top-2
  peer-focus:text-xs
  peer-focus:text-blue-500
  peer-focus:bg-white
  peer-focus:px-1

  peer-not-placeholder-shown:-top-2
  peer-not-placeholder-shown:text-xs
  peer-not-placeholder-shown:text-blue-500
  peer-not-placeholder-shown:bg-white
  peer-not-placeholder-shown:px-1
`;

const MainPage = () => {
  const { formData, handleChange, isPending, handleLogin } = useLogin();

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-gray-100">
      
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6">

          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-800">
              Todo App
            </h1>
            <p className="text-gray-400 mt-1">Welcome back 👋</p>
          </div>

          <form className="space-y-5">
            <div className="relative">
              <input
                type="text"
                placeholder=" "
                id="user_id"
                onChange={handleChange}
                value={formData.user_id}
                className={input_Design}
              />
              <label htmlFor="user_id" className={label}>
                Username or Email
              </label>
            </div>

            <div className="relative">
              <input
                type="password"
                placeholder=" "
                id="password"
                onChange={handleChange}
                value={formData.password}
                className={input_Design}
              />
              <label htmlFor="password" className={label}>
                Password
              </label>
            </div>
          </form>

          <button
            onClick={handleLogin}
            className="w-full py-3 rounded-lg bg-blue-500 text-white font-semibold
            hover:bg-blue-600 active:scale-[0.98]
            transition-all duration-200 shadow-md"
          >
            {isPending ? "Logging in..." : "Login"}
          </button>

          <div className="text-center text-sm text-gray-400">
            Don’t have an account?{" "}
            <span className="text-blue-500 cursor-pointer hover:underline">
              Register
            </span>
          </div>

        </div>
      </div>

      <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-10">
        <div className="max-w-md text-center space-y-4">
          <h2 className="text-4xl font-bold">Stay Organized</h2>
          <p className="text-blue-100">
            Manage your tasks efficiently and boost your productivity with our Todo Application.
          </p>
        </div>
      </div>

    </div>
  );
};

export default MainPage;