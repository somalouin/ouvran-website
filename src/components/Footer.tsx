export function Footer({ className = "" }: { className?: string }) {
  const year = new Date().getFullYear();

  return (
    <footer
      className={`shrink-0 border-t-2 border-black bg-[#40456A] px-6 py-2 text-center text-base text-[#F99D1B] ${className}`}
    >
      © {year} Ouvran Golf
    </footer>
  );
}
