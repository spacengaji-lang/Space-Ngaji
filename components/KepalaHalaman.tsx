export default function KepalaHalaman({ judul, children }: { judul: string; children: React.ReactNode }) {
  return (
    <div className="wadah pt-14 text-center sm:pt-20">
      <h1 className="text-4xl sm:text-5xl">{judul}</h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-redup">{children}</p>
    </div>
  );
}
