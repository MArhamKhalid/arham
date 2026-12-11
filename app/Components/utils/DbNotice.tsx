// Chhota inline notice jab database available na ho
export default function DbNotice({ className = "" }: { className?: string }) {
  return (
    <p role="status" className={`text-xs sm:text-sm text-red-500 ${className}`}>
      <i className="fa-solid fa-triangle-exclamation mr-1"></i>
      Database unavailable. Showing saved content; changes can&apos;t be saved right now.
    </p>
  );
}
