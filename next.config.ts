import type { NextConfig } from "next";

// Foto sudah dikecilkan sebelum disimpan, jadi tidak perlu layanan pengubah gambar di server.
const nextConfig: NextConfig = { images: { unoptimized: true } };

export default nextConfig;
