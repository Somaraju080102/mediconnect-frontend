import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axiosClient";
import SpecializationCard from "../UiComponents/SpecializationCard";


export default function Specializations() {
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const navigate = useNavigate();


useEffect(() => {
let mounted = true;
axios.get('/specilizations')
.then(res => {
if (mounted) setData(res.data || []);
})
.catch(err => console.error(err))
.finally(() => mounted && setLoading(false));
return () => { mounted = false; };
}, []);


return (
<div>
<h1 className="text-2xl font-bold mb-4">Choose an issue / specialization</h1>
{loading ? (
<div>Loading...</div>
) : (
<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
{data.map((s, idx) => (
// Data can be string or object like { specialization: 'Cardio' }
<SpecializationCard
key={idx}
label={typeof s === 'string' ? s : (s.specialization || s.specilization || '')}
onClick={() => navigate(`/doctors/${encodeURIComponent(typeof s === 'string' ? s : (s.specialization || s.specilization))}`)}
/>
))}
</div>
)}
</div>
);
}