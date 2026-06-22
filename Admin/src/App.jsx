import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Admin from "./Admin";
import Dashboard from "./assets/Dashboard";
import Orders from "./Orders";
import Allorder from "./Allorder";
import User from "./User";

const App = () => {
  return (
    <>
      <Toaster />
      <Router>
        <Routes>
          <Route path="/" element={<Admin />} />
          <Route path="/Dashboard" element={<Dashboard />} />
          <Route path="/Orders" element={<Orders />} />
          <Route path="/dashboard/Allorder" element={<Allorder />} />
          <Route path="/dashboard/User" element={<User />} />
        </Routes>
      </Router>
    </>
  );
};

export default App;
