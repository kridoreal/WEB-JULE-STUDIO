# Arsitektur Website

Website adalah aplikasi Vite/React statis yang terpisah dari aplikasi JULE STUDIO.

## Struktur

- `src/components/`: komponen React dan scene 3D
- `src/sections/`: area dapat dikembangkan menjadi pemisahan section
- `src/data/`: data konten terverifikasi
- `src/styles/`: gaya responsif dan visual
- `src/three/`: tempat integrasi Three.js lanjut
- `public/assets/`: identitas visual JULE STUDIO

## Interaksi

- Navigasi memakai anchor dan smooth scrolling.
- Scene 3D dibangun lazy-loaded melalui React Three Fiber.
- Canvas mendukung DPR terbatas untuk performa menengah.
- Deteksi WebGL menyediakan fallback visual CSS.
- Framer Motion hanya memulai reveal saat section berada di viewport.
- Demonstrasi memakai data simulasi dan selalu diberi label.

## Keterbatasan

Website ini tidak terhubung ke API JULE STUDIO dan tidak menerima credential, token, atau data live nyata. Konten platform dan fitur berasal dari audit proyek sumber, bukan klaim konektivitas eksternal saat ini.
