import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser, updateUser } from "../../features/users/userSlice";
import { emailValidate } from "../../services/userService";
import Navbar from "../Navbar/Navbar";

const UserForm = () => {
  const dispatch = useDispatch();
  const { users, editIndex } = useSelector((state) => state.users);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editIndex !== null) {
      setName(users[editIndex].name);
      setEmail(users[editIndex].email);
    }
  }, [editIndex, users]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!emailValidate(email)) {
      setError("Please enter a valid email address");
      return;
    }
    const user = { name, email };

    if (editIndex !== null) {
      dispatch(updateUser(user));
    } else {
      dispatch(addUser(user));
      setError("User Added.")
    }
    setName("");
    setEmail("");
    // setError("");
    setTimeout(() => {
      setError("");
    }, 1000);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow mb-4"
    >
      <input
        className="border p-2 w-full mb-2"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        className="border p-2 w-full mb-2"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        {/* {editIndex !== null ? "Update User" : "Add User"} */}
        Add User
      </button>
      {error && (
        <p className="text-red-500 text-sm mb-3 text-center">
          {error}
        </p>
      )}
    </form>

  );
};

export default UserForm;
