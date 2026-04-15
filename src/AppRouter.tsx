import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./views/pages/LoginPage";
import RegisterPage from "./views/pages/RegisterPage";
import UserDetailsPage from "./views/pages/UserDetailsPage";
import UsersListPage from "./views/pages/UsersListPage";
import UserEditPage from "./views/pages/UserEditPage";
import AuctionCreatePage from "./views/pages/AuctionCreatePage";
import AuctionEditPage from "./views/pages/AuctionEditPage";
import AuctionDetailsPage from "./views/pages/AuctionDetailsPage";
import AuctionListPage from "./views/pages/AuctionListPage";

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
      path="/users/:id"
      element={
        <PrivateRoute>
          <UserDetailsPage />
        </PrivateRoute>
      }
    />

    <Route
      path="/users/:id/edit"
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
          <AuctionListPage />
        </PrivateRoute>
      }
    />

    <Route
      path="/auctions/create"
      element={
        <PrivateRoute>
          <AuctionCreatePage />
        </PrivateRoute>
      }
    />

    <Route
      path="/auctions/:id/edit"
      element={
        <PrivateRoute>
          <AuctionEditPage />
        </PrivateRoute>
      }
    />

    <Route
      path="/auctions/:id"
      element={
        <PrivateRoute>
          <AuctionDetailsPage />
        </PrivateRoute>
      }
    />

    {/* Fallback */}
    <Route path="*" element={<Navigate to="/login" />} />
  </Routes>
);

export default AppRouter;