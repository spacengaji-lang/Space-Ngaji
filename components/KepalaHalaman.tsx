import Image from "next/image";

export default function KepalaHalaman({ judul, foto, children }: { judul: string; foto: string; children: React.ReactNode }) {
  return (
    <div className="latar-gelap relative -mt-[70px] overflow-hidden bg-malam pt-[70px] text-center text-white">
      <Image src={`/foto/${foto}.jpg`} alt="" fill preload sizes="100vw" className="dekat-pelan object-cover opacity-30" />
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-malam/70 to-malam/90" />
      <div className="wadah masuk relative pb-28 pt-14 sm:pt-20">
        <h1 className="text-4xl sm:text-[3.5rem]">{judul}</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">{children}</p>
      </div>
    </div>
  );
}
