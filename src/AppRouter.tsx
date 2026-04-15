import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./views/pages/LoginPage";
import RegisterPage from "./views/pages/RegisterPage";
import AuctionsPage from "./views/pages/AuctionsPage";
import UserViewPage from "./views/pages/UserViewPage";
import UsersListPage from "./views/pages/UsersListPage";
import UserEditPage from "./views/pages/UserEditPage";

const PrivateRoute = ({ children }: any) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

const AppRouter = () => (
  <Routes>
    {/* Public routes */}
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />

    {/* Protected routes */}
    <Route
      path="/users"
      element={
        <PrivateRoute>
          <UsersListPage />
        </PrivateRoute>
      }
    />

    <Route
      path="/users/view/:id"
      element={
        <PrivateRoute>
          <UserViewPage />
        </PrivateRoute>
      }
    />

    <Route
      path="/users/edit/:id"
      element={
        <PrivateRoute>
          <UserEditPage />
        </PrivateRoute>
      }
    />

    <Route
      path="/auctions"
      element={
        <PrivateRoute>
          <AuctionsPage />
        </PrivateRoute>
      }
    />

    {/* Fallback */}
    <Route path="*" element={<Navigate to="/login" />} />
  </Routes>
);

export default AppRouter;