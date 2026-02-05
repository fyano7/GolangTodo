import { Routes, Route } from "react-router";
import Signup from "./pages/signup";
import Dashboard from "./pages/dashboard";
import Login from "./pages/login";

function Router() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/" element={<Dashboard/>} />
      </Routes>
    </>
  );
}

export default Router;
