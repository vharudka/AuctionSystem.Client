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
import BidsListPage from "./views/pages/BidsListPage";
import BidCreatePage from "./views/pages/BidCreatePage";
import NavbarLayout from "./views/components/NavbarLayout";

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
          <NavbarLayout>
            <UsersListPage />
          </NavbarLayout>
        </PrivateRoute>
      }
    />

    <Route
      path="/users/:id"
      element={
        <PrivateRoute>
          <NavbarLayout>
            <UserDetailsPage />
          </NavbarLayout>
        </PrivateRoute>
      }
    />

    <Route
      path="/users/:id/edit"
      element={
        <PrivateRoute>
          <NavbarLayout>
            <UserEditPage />
          </NavbarLayout>
        </PrivateRoute>
      }
    />

    <Route
      path="/auctions"
      element={
        <PrivateRoute>
          <NavbarLayout>
            <AuctionListPage />
          </NavbarLayout>
        </PrivateRoute>
      }
    />

    <Route
      path="/auctions/create"
      element={
        <PrivateRoute>
          <NavbarLayout>
            <AuctionCreatePage />
          </NavbarLayout>
        </PrivateRoute>
      }
    />

    <Route
      path="/auctions/:id/edit"
      element={
        <PrivateRoute>
          <NavbarLayout>
            <AuctionEditPage />
          </NavbarLayout>
        </PrivateRoute>
      }
    />

    <Route
      path="/auctions/:id"
      element={
        <PrivateRoute>
          <NavbarLayout>
            <AuctionDetailsPage />
          </NavbarLayout>
        </PrivateRoute>
      }
    />

    <Route
      path="/auctions/:auctionId/bids"
      element={
        <PrivateRoute>
          <NavbarLayout>
            <BidsListPage />
          </NavbarLayout>
        </PrivateRoute>
      }
    />

    <Route
      path="/auctions/:auctionId/bids/create"
      element={
        <PrivateRoute>
          <NavbarLayout>
            <BidCreatePage />
          </NavbarLayout>
        </PrivateRoute>
      }
    />

    {/* Fallback */}
    <Route path="*" element={<Navigate to="/login" />} />
  </Routes>
);

export default AppRouter;