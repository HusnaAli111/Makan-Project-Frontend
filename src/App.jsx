import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/SigninPage";
import Dashboard from "./pages/Dashboard";
import FoodItems from "./pages/FoodItems"
import { logout } from "./services/authService";
import EditFoodItem from "./pages/EditFoodItem"
import MyBusiness from "./pages/MyBusiness"
import EditBusiness from "./pages/EditBusiness"
import Orders from "./pages/Order"
import BrowseBusinesses from "./pages/BrowseBusinesses"
import BusinessMenu from "./pages/BusinessMenu"
import AdminDashboard from "./pages/AdminDashboard"
import AdminBusinesses from "./pages/AdminBusinesses"
import Category from "./pages/Category"
import CreateBusiness from "./pages/CreateBusiness"

function App() {
  function getUserFromToken() {
    const token = localStorage.getItem("token");

    if (!token) return null;

    return JSON.parse(atob(token.split(".")[1]));
  };


  const [user, setUser] = useState(getUserFromToken());

  function handleLogout() {
    logout();
    setUser(null);
  }

  return (
    <div>
      <Navbar user={user} handleLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage setUser={setUser} />} />
  <Route path="/dashboard" element={
        user?.role === "admin" ? <Navigate to="/admin" /> :
        user?.role === "seller" ? <Dashboard user={user} /> :
        user?.role === "customer" ? <Navigate to="/browse-businesses" /> :
        <Navigate to="/sign-in" />
    }
/>
        <Route
          path="/food-items"
          element={user ? <FoodItems /> : <Navigate to="/sign-in" />}
        />
        <Route
    path="/food-items/edit/:id"
    element={user ? <EditFoodItem /> : <Navigate to="/sign-in" />}
/>
<Route
    path="/my-business"
    element={user ? <MyBusiness /> : <Navigate to="/sign-in" />}
/>
<Route
    path="/my-business/edit"
    element={user ? <EditBusiness /> : <Navigate to="/sign-in" />}
/>
<Route
    path="/orders"
    element={user ? <Orders user={user} /> : <Navigate to="/sign-in" />}
/>
<Route
    path="/browse-businesses"
    element={user ? <BrowseBusinesses /> : <Navigate to="/sign-in" />}
/>
<Route
    path="/businesses/:id"
    element={user ? <BusinessMenu /> : <Navigate to="/sign-in" />}
/>
<Route
  path="/admin"
  element={user?.role === "admin" ? <AdminDashboard /> : <Navigate to="/sign-in" />}
/>
<Route
  path="/admin/businesses"
  element={user?.role === "admin" ? <AdminBusinesses /> : <Navigate to="/sign-in" />}
/>
<Route
    path="/admin/categories"
    element={user?.role === "admin" ? <Category /> : <Navigate to="/sign-in" />}
/>
<Route path="/create-business" element={<CreateBusiness />} />


      </Routes>
    </div>
  );
}

export default App;
