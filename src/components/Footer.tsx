export function Footer({ className = "" }: { className?: string }) {
  const year = new Date().getFullYear();

  return (
    <footer
      className={`shrink-0 border-t-2 border-black bg-[#C2612C] px-6 py-2 text-center text-base text-white/70 ${className}`}
    >
      © {year} Ouvran Golf
    </footer>
  );
}
