export default function KepalaHalaman({ label, judul, children }: { label: string; judul: string; children: React.ReactNode }) {
  return (
    <div className="bg-biru pb-20 pt-14 text-white sm:pb-28 sm:pt-20">
      <div className="wadah">
        <p className="label-atas text-terang!">{label}</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">{judul}</h1>
        <p className="mt-4 max-w-xl text-langit">{children}</p>
      </div>
    </div>
  );
}
