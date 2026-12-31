export default function KepalaHalaman({ judul, children }: { judul: string; children: React.ReactNode }) {
  return (
    <div className="bg-biru py-12 text-white sm:py-16">
      <div className="wadah">
        <h1 className="mt-3 text-4xl sm:text-5xl">{judul}</h1>
        <p className="mt-4 max-w-xl text-langit">{children}</p>
      </div>
    </div>
  );
}
