import { Link, useLocation } from "react-router-dom";


export default function Navbar() {
const loc = useLocation();
return (
<nav className="bg-white shadow-sm">
<div className="container mx-auto px-4 py-3 flex items-center justify-between">
<div className="flex items-center gap-4">
<div className="text-2xl font-bold">MediConnect</div>
<div className="text-slate-500">Doctor Appointments</div>
</div>


<div className="flex items-center gap-4">
<Link className={`px-3 py-2 ${loc.pathname === '/profile' ? 'text-sky-600' : 'text-slate-600'}`} to="/profile">Profile</Link>
<Link className={`px-3 py-2 ${loc.pathname === '/booked' ? 'text-sky-600' : 'text-slate-600'}`} to="/booked">Booked</Link>
<Link className={`px-3 py-2 ${loc.pathname === '/slots' ? 'text-sky-600' : 'text-slate-600'}`} to="/slots/" >Slots</Link>
<Link className={`px-3 py-2 ${loc.pathname === '/create-slot' ? 'text-sky-600' : 'text-slate-600'}`} to="/create-slot">Create Slot</Link>
</div>
</div>
</nav>
);
}