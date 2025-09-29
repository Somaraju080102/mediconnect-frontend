

export default function SpecializationCard({ label, onClick }) {
return (
<div
role="button"
onClick={onClick}
className="border rounded-lg p-6 text-center cursor-pointer hover:shadow-lg transition bg-white"
>
<div className="text-sm text-slate-500">Specialization</div>
<div className="mt-2 text-lg font-semibold">{label}</div>
</div>
);
}