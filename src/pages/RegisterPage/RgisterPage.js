import RegisterForm from "../../components/AuthComponent/RegisterForm";
import { AuthBackgroundImage } from "../../lib/images";

const RegisterPage = () => {
  return (
    <div className="min-h-screen flex">
      
      <div
        className="hidden md:flex w-1/2 bg-cover bg-center"
        style={{ backgroundImage: `url('${AuthBackgroundImage}')` }}
      >
        <div className="bg-black/40 w-full flex items-center justify-center">
          <h1 className="text-white text-4xl font-bold">
            Create Account ✨
          </h1>
        </div>
      </div>

      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-100">
        <RegisterForm />
      </div>
    </div>
  );
};

export default RegisterPage;
