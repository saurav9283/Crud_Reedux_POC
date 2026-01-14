import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../src/pages/LoginPage/LoginPage";
import UserListPage from "../src/pages/UserListPage/UserListPage";
import AddUserPage from "../src/pages/AddUserPage/AddUserPage";
import ProtectedRoute from "../src/components/AuthComponent/ProtectedRoute";
import RegisterPage from "../src/pages/RegisterPage/RgisterPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <UserListPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-user"
          element={
            <ProtectedRoute>
              <AddUserPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/users" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
