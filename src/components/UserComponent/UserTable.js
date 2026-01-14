import { useDispatch, useSelector } from "react-redux";
import { deleteUser, setEditIndex } from "../../features/users/userSlice";
import { useState } from "react";
import EditUserModal from "./EditUserModal";

const UserTable = () => {
  const [openModal, setOpenModal] = useState(false);
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.users);

  const handleEdit = (index) => {
    dispatch(setEditIndex(index));
    setOpenModal(true);
  };

  return (
    <>
      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users && users.length > 0 ? (
            users?.map((user, index) => (
              <tr key={index}>
                <td className="border p-2">{user?.name}</td>
                <td className="border p-2">{user?.email}</td>
                <td className="border p-2 space-x-2">
                  <button
                    onClick={() => handleEdit(index)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => dispatch(deleteUser(index))}
                    className="bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-center p-4">
                No data found. Add user.
              </td>
            </tr>
          )}
        </tbody>

      </table>
      {openModal && (
        <EditUserModal onClose={() => setOpenModal(false)} />
      )}
    </>
  );
};

export default UserTable;
