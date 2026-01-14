import UserForm from "../../components/UserComponent/UserForm";
import UserTable from "../../components/UserComponent/UserTable";

const UserPage = () => {
  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">
        Redux Toolkit CRUD App
      </h1>
      <UserForm />
      <UserTable />
    </div>
  );
};

export default UserPage;
