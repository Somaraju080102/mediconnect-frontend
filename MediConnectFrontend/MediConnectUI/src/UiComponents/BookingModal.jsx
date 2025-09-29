

export default function BookingModal({ open, slot, onClose, onConfirm }) {
if (!open) return null;
return (
<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
<div className="bg-white rounded-lg w-11/12 md:w-1/3 p-6">
<h3 className="text-lg font-semibold">Confirm Booking</h3>
<div className="mt-4">
<div><strong>Doctor:</strong> {slot.doctorName}</div>
<div className="mt-2"><strong>Time:</strong> {slot.time}</div>
<div className="mt-2"><strong>Date:</strong> {slot.date}</div>
</div>
<div className="mt-6 flex justify-end gap-2">
<button className="px-4 py-2 rounded-md border" onClick={onClose}>Cancel</button>
<button className="px-4 py-2 rounded-md bg-sky-600 text-white" onClick={onConfirm}>Confirm</button>
</div>
</div>
</div>
);
}