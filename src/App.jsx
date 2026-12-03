import { BrowserRouter, Route, Routes } from "react-router-dom";
import Shell from "@/components/Shell";
import Home from "@/pages/Home";
import Tickets from "@/pages/Tickets";
import DomesticTickets from "@/pages/DomesticTickets";
import CarRental from "@/pages/CarRental";
import Journeys from "@/pages/Journeys";
import JourneyDetail from "@/pages/JourneyDetail";
import Journal from "@/pages/Journal";
import StoryPage from "@/pages/StoryPage";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Login from "@/pages/Login";
import Admin from "@/pages/admin/Admin";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route path="/" element={<Home />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/tickets/nepal" element={<DomesticTickets />} />
          <Route path="/cars" element={<CarRental />} />
          <Route path="/journeys" element={<Journeys />} />
          <Route path="/journeys/:slug" element={<JourneyDetail />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<StoryPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/admin/*" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}
