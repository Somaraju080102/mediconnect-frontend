

export default function SlotSelector({ slots = [], onSelect }) {
if (!slots?.length) return <div className="text-center text-slate-500">No available slots.</div>;


return (
<div className="grid grid-cols-2 md:grid-cols-4 gap-3">
{slots.map(slot => (
<button
key={slot.id}
disabled={slot.status !== 'AVAILABLE'}
onClick={() => onSelect(slot)}
className={`p-3 rounded-md border text-left ${slot.status === 'AVAILABLE' ? 'hover:shadow-md' : 'opacity-50 cursor-not-allowed'} bg-white`}
>
<div className="font-semibold">{slot.time || slot.slotTime || slot.startTime}</div>
<div className="text-sm text-slate-500">{slot.date || slot.slotDate}</div>
</button>
))}
</div>
);
}