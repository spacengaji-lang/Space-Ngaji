"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TombolTrialMengambang() {
  if (usePathname() === "/trial") return null;
  return (
    <div className="fixed inset-x-0 bottom-0 border-t border-garis bg-krem p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <Link href="/trial" className="tombol w-full">Trial Gratis</Link>
    </div>
  );
}
