import logo from "../assets/google_logo.png";

type LoginProps = {
  switchPage: () => void;
};

function SignupPage({ switchPage }: LoginProps) {
  return (
    <div className="h-screen">
      <div className="h-screen flex justify-center items-center">
        <form action="" className="bg-gray-200 p-3 rounded-lg w-100">
          <h2 className="italic flex justify-center">Welcome</h2>
          <h2 className="font-bold flex justify-center text-2xl pb-3">
            Sign up
          </h2>

          <div className="p-2">
            <input
              type="text"
              placeholder="Name"
              className="border-none bg-white hover:shadow-xl w-full p-2 rounded-lg border-gray-400 focus:shadow focus:outline-none"
            />
          </div>
          <div className="p-2">
            <input
              type="text"
              placeholder="Email"
              className="border-none bg-white hover:shadow-xl w-full p-2 rounded-lg border-gray-400 focus:shadow focus:outline-none"
            />
          </div>
          <div className="p-2">
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="border-none bg-white hover:shadow-xl border-gray-400 w-full p-2 rounded-lg focus:shadow focus:outline-none"
            />
          </div>
          <div className="p-2">
            <button className="border p-2 bg-blue-500 rounded-lg text-white border-none w-full cursor-pointer">
              Sign up
            </button>
            <hr className="my-7 border-gray-300" />
            <button className="flex items-center justify-center bg-gray-300 p-2 w-full m-2 rounded-lg cursor-pointer">
              <img src={logo} alt="" className="w-7 h-6 pr-1 " />
              Continue with Google
            </button>
          </div>
          <p className="text-sm text-gray-600 flex justify-center">
            Already have an account?{" "}
          </p>
          <p
            onClick={switchPage}
            className="text-sm flex justify-center text-blue-500 cursor-pointer"
          >
            Sign in here!
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignupPage;
