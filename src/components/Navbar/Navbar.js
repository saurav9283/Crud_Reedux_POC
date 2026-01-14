import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { logout } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features/auth/authSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const [showProfile, setShowProfile] = useState(false);
  const  currentUser = useSelector((state) => state.auth.currentUser)
  // console.log('currentUser: ', currentUser);

  const handleLogout = () => {
    dispatch(logout());

  };

  return (
    <nav className="w-full bg-gray-900 text-white px-6 py-3 flex justify-between items-center">
      
      <h1 className="text-xl font-bold cursor-pointer">
        Demo
      </h1>

      <div
        className="relative"
        onMouseEnter={() => setShowProfile(true)}
        onMouseLeave={() => setShowProfile(false)}
      >
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center cursor-pointer">
          <span className="font-bold uppercase">
            {currentUser?.name?.charAt(0)}
          </span>
        </div>

        {showProfile && (
          <div className="absolute right-0 mt-2 w-40 bg-white text-black rounded shadow-lg p-3 z-50">
            <p className="font-semibold">
              {currentUser?.name}
            </p>
            <button
              onClick={handleLogout}
              className="mt-2 text-sm text-red-600 hover:underline"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
