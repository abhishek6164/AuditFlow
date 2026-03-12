import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./component/Login/Login";
import Signup from "./component/Login/SingUp";
import DashBoard from "./component/dashboard/DashBoard";

import Overview from "./component/pages/Overview";
import MyAudits from "./component/pages/MyAudits";
import Calendar from "./component/pages/Calendar";
import Reports from "./component/pages/Reports";
import Profile from "./component/pages/Profile";
import Help from "./component/pages/Help";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={<DashBoard />}>
          <Route index element={<Overview />} />
          <Route path="audits" element={<MyAudits />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="reports" element={<Reports />} />
          <Route path="profile" element={<Profile />} />
          <Route path="help" element={<Help />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;