import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axiosClient";
import DoctorCard from "../UiComponents/DoctorCard";


export default function Doctors() {
const { specialization } = useParams();
const [doctors, setDoctors] = useState([]);
const [loading, setLoading] = useState(true);


useEffect(() => {
let mounted = true;
if (!specialization) return;
axios.get(`/doctor/${encodeURIComponent(specialization)}`)
.then(res => mounted && setDoctors(res.data || []))
.catch(err => console.error(err))
.finally(() => mounted && setLoading(false));
return () => { mounted = false; };
}, [specialization]);


return (
<div>
<h1 className="text-2xl font-bold mb-4">Doctors — {specialization}</h1>
{loading ? <div>Loading...</div> : (
<div className="space-y-3">
{doctors.map(doc => <DoctorCard key={doc.id} doctor={doc} />)}
</div>
)}
</div>
);
}