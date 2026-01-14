
import LoginForm from "../../components/AuthComponent/LoginForm";
import { AuthBackgroundImage } from "../../lib/images";

const LoginPage = () => {


  return (
    <div className="min-h-screen flex">

      {/* Left section */}
      <div
        className="hidden md:flex w-1/2 bg-cover bg-center"
        style={{ backgroundImage: `url('${AuthBackgroundImage}')` }}
      >
        <div className="bg-black/40 w-full flex items-center justify-center">
          <h1 className="text-white text-4xl font-bold">
            Welcome Back 🚀
          </h1>
        </div>
      </div>

      {/* right login Section */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-100">
        <LoginForm />
      </div>

    </div>
  );
};

export default LoginPage;
