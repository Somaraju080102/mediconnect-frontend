import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "../api/axiosClient";
import BookingModal from "../UiComponents/BookingModal";
import SlotSelector from "../UiComponents/SlotSelector";


export default function Slots() {
const { doctorId } = useParams();
const [slots, setSlots] = useState([]);
const [loading, setLoading] = useState(true);
const [selectedSlot, setSelectedSlot] = useState(null);
const [modalOpen, setModalOpen] = useState(false);
const navigate = useNavigate();


useEffect(() => {
let mounted = true;
if (!doctorId) return;
axios.get(`/slots/${doctorId}`)
.then(res => mounted && setSlots(res.data || []))
.catch(err => console.error(err))
.finally(() => mounted && setLoading(false));
return () => { mounted = false; };
}, [doctorId]);


function handleSelect(slot) {
setSelectedSlot(slot);
setModalOpen(true);
}


function handleConfirm() {
// hardcoded patient id for now (you said auth not ready)
const body = { slotId: selectedSlot.id, patientId: 101 };
axios.post('/slots/book', body)
.then(res => {
alert('Booked!');
setModalOpen(false);
// refresh slots
return axios.get(`/slots/${doctorId}`);
})
.then(res => setSlots(res.data || []))
.catch(err => {
console.error(err);
alert('Booking failed');
});
}


return (
<div>
<h1 className="text-2xl font-bold mb-4">Available Slots</h1>
{loading ? <div>Loading...</div> : (
<div>
<SlotSelector slots={slots} onSelect={handleSelect} />
</div>
)}


<BookingModal
open={modalOpen}
slot={selectedSlot || {}}
onClose={() => setModalOpen(false)}
onConfirm={handleConfirm}
/>
</div>
);
}