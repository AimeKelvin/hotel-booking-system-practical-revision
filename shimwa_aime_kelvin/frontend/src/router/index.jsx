import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import PageOne from "../pages/PageOne";
import PageTwo from "../pages/PageTwo";
import PageThree from "../pages/PageThree";
import Templates from "../pages/Templates";
import PageFour from "../pages/pageFour";
import UserManagement from "../pages/UserManagement";

const Guard = ({ children }) => <ProtectedRoute>{children}</ProtectedRoute>;
export default function Router() {
  return <BrowserRouter><Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/" element={<Guard><Dashboard /></Guard>} />
    <Route path="/Rooms" element={<Guard><PageOne /></Guard>} />
    <Route path="/Guests" element={<Guard><PageTwo /></Guard>} />
    <Route path="/Payments" element={<Guard><PageThree /></Guard>} />
    <Route path="/Reports" element={<Guard><Templates /></Guard>} />
     <Route path="/Bookings" element={<Guard><PageFour /></Guard>} />
    <Route path="/users" element={<Guard><UserManagement /></Guard>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></BrowserRouter>
}
