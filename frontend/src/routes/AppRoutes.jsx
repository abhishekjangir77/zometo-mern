import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FoodPartnerLogin from "../pages/auth/FoodPartnerLogin.jsx";
import FoodPartnerRegister from "../pages/auth/FoodPartnerRegister.jsx";
import UserLogin from "../pages/auth/UserLogin.jsx";
import UserRegister from "../pages/auth/UserRegister.jsx";
import ChooseRegister from "../pages/auth/ChooseRegister.jsx";
import Home from "../pages/general/Home.jsx";
import CreateFood from "../pages/food-partner/CreateFood.jsx";
import Profile from "../pages/food-partner/Profile.jsx"
import SavedPage from '../pages/general/Save.jsx'


export const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<ChooseRegister />} />
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route
          path="/food-partner/register"
          element={<FoodPartnerRegister />}
        />
        <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
        <Route path="/" element={<Home />} />
        <Route path="/create-food" element={<CreateFood />} />
        <Route path="food-Partner/:id" element={<Profile />} />
        <Route path="/saved" element={<SavedPage />} />

      </Routes>
    </Router>
  );
};
