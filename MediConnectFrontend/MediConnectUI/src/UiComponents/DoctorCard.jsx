import { useNavigate } from "react-router-dom";


export default function DoctorCard({ doctor }) {
const navigate = useNavigate();
return (
<div className="border rounded-lg p-4 bg-white flex items-center justify-between">
<div>
<div className="font-semibold">{doctor.name || doctor.fullName || 'Dr. Unknown'}</div>
<div className="text-sm text-slate-500">{doctor.specialization}</div>
<div className="text-sm mt-1">{doctor.experience ? `${doctor.experience} yrs` : ''}</div>
</div>
<div>
<button
onClick={() => navigate(`/slots/${doctor.id}`)}
className="px-4 py-2 bg-sky-600 text-white rounded-md"
>
View Slots
</button>
</div>
</div>
);
}