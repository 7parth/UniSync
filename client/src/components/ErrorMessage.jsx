export default function ErrorMessage({ message }) {
  return (
    <div className="flex items-center gap-3 bg-[#f95630]/10 text-[#b02500] rounded-xl px-4 py-3 text-sm font-semibold">
      <span className="material-symbols-outlined text-base">error</span>
      {message}
    </div>
  );
}
