import React from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import UserProvider from "./providers/UserProvider";
import AuthGuard from "./components/guards/AuthGuard";
import GuestGuard from "./components/guards/GuestGuard";

import Header from "./components/header/Header";
import ScooterEdit from "./components/scooter-edit/ScooterEdit";
import Footer from "./components/Footer";
import Home from "./components/home/Home";
import Market from "./components/market/Market";
import Contact from "./components/contact/Contact";
import Login from "./components/login/Login";
import Logout from "./components/logout/Logout";
import Register from "./components/register/Register";
import ScooterDetails from "./components/scooter-details/ScooterDetails";
import ScooterCreate from "./components/scooter-create/ScooterCreate";

function App() {
  return (
    <UserProvider>
      <div className="flex min-h-screen flex-col bg-slate-100 text-slate-900">
        <Header />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route index element={<Home />} />
            <Route path="/market" element={<Market />} />
            <Route path="/market/:scooterId/details" element={<ScooterDetails />} />
            <Route path="/contacts" element={<Contact />} />
            <Route element={<AuthGuard />}>
              <Route path="/market/create" element={<ScooterCreate />} />
              <Route path="/market/:scooterId/edit" element={<ScooterEdit />} />
              <Route path="/logout" element={<Logout />} />
            </Route>
            <Route element={<GuestGuard />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>
          </Routes>
        </main>
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        <Footer />
      </div>
    </UserProvider>
  );
}

export default App;
