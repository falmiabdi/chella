import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import Navigation from "./components/Navigation";
import ProtectedRoute from "./router/ProtectedRouter";
import MainDashboardPage from "./components/Layout/MainDashboardPage";
import HeroSection from "./components/HeroSection";
import DashboardHome from "./features/Dashboard/DashboardHome";
import ReferralPage from "./features/Referrals/pages/ReferralPage";
import Profiles from "./features/Profiles/Profiles";
import TaskPage from "./features/Tasks/pages/TaskPage";
import TransactionPage from "./features/Transactions/TransactionPage";
import TransferPage from "./features/Transfer/TransferPage";
import CardHeroSection from "./components/CardHeroSection";
import Footer from "./components/Footer";
import FormLogin from "./components/FormLogin";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navigation />
              <HeroSection />
              <CardHeroSection />
              <Footer />
            </>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <MainDashboardPage />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="referrals" element={<ReferralPage />} />
          <Route path="tasks" element={<TaskPage />} />
          <Route path="transactions" element={<TransactionPage />} />
          <Route path="transfer" element={<TransferPage />} />
          <Route path="profile" element={<Profiles />} />
        </Route>
        <Route path="/hero" element={<HeroSection />} />
        <Route path="/login" element={<FormLogin />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;


