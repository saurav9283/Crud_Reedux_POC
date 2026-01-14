import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateUser, setEditIndex } from "../../features/users/userSlice";

const EditUserModal = ({ onClose }) => {
  const dispatch = useDispatch();
  const { users, editIndex } = useSelector((state) => state.users);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editIndex !== null) {
      setName(users[editIndex].name);
      setEmail(users[editIndex].email);
    }
  }, [editIndex, users]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateUser({ name, email }));
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md">
        <h2 className="text-lg font-bold mb-4">Edit User</h2>

        <form onSubmit={handleSubmit}>
          <input
            className="border p-2 w-full mb-3"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            required
          />
          <input
            className="border p-2 w-full mb-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                dispatch(setEditIndex(null));
                onClose();
              }}
              className="px-4 py-2 bg-gray-400 rounded text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 rounded text-white"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUserModal;
