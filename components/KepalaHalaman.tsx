export default function KepalaHalaman({ judul, children }: { judul: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-garis bg-es py-12 sm:py-16">
      <div className="wadah">
        <h1 className="text-4xl text-biru sm:text-5xl">{judul}</h1>
        <p className="mt-3 max-w-xl text-redup">{children}</p>
      </div>
    </div>
  );
}
