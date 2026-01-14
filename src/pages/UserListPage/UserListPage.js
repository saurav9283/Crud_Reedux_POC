import Navbar from "../../components/Navbar/Navbar";
import UserTable from "../../components/UserComponent/UserTable";
import { Link } from "react-router-dom";

const UserListPage = () => {
    return (
        <>
            <Navbar />
            <div className="max-w-4xl mx-auto mt-10">
                <div className="flex justify-between mb-4">
                    <h2 className="text-xl font-bold">Users</h2>
                    <Link
                        to="/add-user"
                        className="bg-blue-600 text-white px-3 py-1 rounded"
                    >
                        Add User
                    </Link>
                </div>
                <UserTable />
            </div>
        </>
    );
};

export default UserListPage;
