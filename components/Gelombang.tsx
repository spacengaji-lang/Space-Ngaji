/** Tepi bergelombang di atas sebuah bagian. Warnanya mengikuti `text-*`, samakan dengan latar bagian. */
export default function Gelombang({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 bottom-full z-10 -mb-px h-8 w-full sm:h-16 ${className}`}>
      <path fill="currentColor" d="M0 34C150 78 330 70 520 50S860 6 1060 22s270 40 380 6v52H0Z" />
    </svg>
  );
}
