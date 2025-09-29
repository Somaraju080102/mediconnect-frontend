import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./UiComponents/Navbar";
import BookedAppointments from "./pages/BookedAppointments";
import CreateSlot from "./pages/CreateSlot";
import Doctors from "./pages/Doctors";
import Profile from "./pages/Profile";
import Slots from "./pages/Slots";
import Specializations from "./pages/Specializations";


export default function App() {
return (
<div className="min-h-screen flex flex-col">
<Navbar />
<main className="flex-1 container mx-auto px-4 py-6">
<Routes>
<Route path="/" element={<Navigate to="/specializations" replace />} />
<Route path="/specializations" element={<Specializations />} />
<Route path="/doctors/:specialization" element={<Doctors />} />
<Route path="/slots/:doctorId" element={<Slots />} />
<Route path="/profile" element={<Profile />} />
<Route path="/booked" element={<BookedAppointments />} />
<Route path="/create-slot" element={<CreateSlot />} />
</Routes>
</main>
</div>
);
}