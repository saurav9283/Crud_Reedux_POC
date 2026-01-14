import Navbar from "../../components/Navbar/Navbar";
import UserForm from "../../components/UserComponent/UserForm";
import { Link } from "react-router-dom";

const AddUserPage = () => {
  return (
    <>
      <Navbar />
      <div className="max-w-xl mx-auto mt-10">

        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-bold">Add User Details</h2>
          <Link
            to="/users"
            className="bg-gray-700 text-white px-3 py-1 rounded"
          >
            User List
          </Link>
        </div>
        <UserForm />
      </div>
    </>
  );
};

export default AddUserPage;
