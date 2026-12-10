import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FacilityGrid, { FacilityItem } from '@/components/FacilityGrid';
import { ChevronRight, Home } from 'lucide-react';

export const revalidate = 0;

const FACILITIES_DATA: FacilityItem[] = [
  {
    id: 1,
    title: 'Ruang Kelas',
    image: '/images/fasilitas/ruang-kelas.jpeg',
    description:
      'Ruang belajar yang nyaman, bersih, dan memiliki sirkulasi udara serta pencahayaan yang baik untuk mendukung proses kegiatan belajar mengajar yang kondusif.',
  },
  {
    id: 2,
    title: 'Ruang Kesenian',
    image: '/images/fasilitas/ruang-musik.jpeg',
    description:
      'Ruang khusus pengembangan minat dan bakat seni peserta didik, mulai dari seni musik tradisional, kompang, hadroh, hingga seni tari dan teater madrasah.',
  },
  {
    id: 3,
    title: 'Lapangan Olahraga',
    image: '/images/fasilitas/lapangan.jpeg',
    description:
      'Area terbuka multifungsi yang digunakan untuk kegiatan pendidikan jasmani, upacara bendera, serta latihan berbagai cabang olahraga seperti voli, futsal, dan bulu tangkis.',
  },
  {
    id: 4,
    title: 'Kantin',
    image: '/images/fasilitas/kantin.jpeg',
    description:
      'Kantin madrasah yang menyediakan beragam makanan dan minuman sehat, higienis, serta halal dengan harga terjangkau bagi seluruh siswa dan tenaga pendidik.',
  },
  {
    id: 5,
    title: 'Tempat Parkir',
    image: '/images/fasilitas/parkir.jpeg',
    description:
      'Area parkir yang tertata rapi, luas, dan aman di lingkungan madrasah untuk menampung kendaraan guru, staf kependidikan, serta tamu yang berkunjung.',
  },
  {
    id: 6,
    title: 'Perpustakaan',
    image: '/images/fasilitas/perpus.jpeg',
    description:
      'Pusat literasi madrasah yang dilengkapi koleksi buku pelajaran, literatur keislaman, ensiklopedia, serta ruang baca yang tenang untuk menumbuhkan budaya membaca siswa.',
  },
  {
    id: 7,
    title: 'Klinik',
    image: '/images/fasilitas/klinik.jpeg',
    description:
      'Fasilitas Unit Kesehatan Sekolah (UKS) dan klinik pertolongan pertama yang dilengkapi tempat tidur istirahat serta obat-obatan dasar untuk menangani kesehatan warga madrasah.',
  },
  {
    id: 8,
    title: 'Mushola',
    image: '/images/fasilitas/ruang-kelas.jpeg',
    description:
      'Sarana ibadah yang bersih dan sejuk sebagai pusat pembinaan karakter religius, pelaksanaan salat berjamaah, tadarus Al-Qur’an, serta kegiatan keagamaan rutin.',
  },
];

export default async function FasilitasPage() {
  const [{ data: settings }, { data: menus }, { data: heroSlides }] = await Promise.all([
    supabase.from('site_settings').select('*').single(),
    supabase.from('menus').select('*').order('order_index'),
    supabase.from('hero_slides').select('image_url').order('order_index', { ascending: true }).limit(1),
  ]);

  const headerBgImage =
    heroSlides?.[0]?.image_url ||
    settings?.hero_image_url ||
    'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar menus={menus || []} settings={settings} />

      {/* Header Banner Full-Width */}
      <section className="relative w-full h-[280px] sm:h-[340px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url(${headerBgImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-emerald-950/75 to-slate-950/85" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3">
          <nav className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300/90 bg-white/10 backdrop-blur-sm px-3.5 py-1 rounded-full border border-white/10">
            <Link href="/" className="hover:text-white flex items-center gap-1 transition">
              <Home className="w-3 h-3" /> Beranda
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
            <span>Profil</span>
            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
            <span className="text-white font-semibold">Fasilitas</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
            Fasilitas Madrasah
          </h1>

          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto font-normal leading-relaxed drop-shadow-sm">
            Sarana dan prasarana pendukung kegiatan belajar mengajar di {settings?.school_name || 'MTsN 3 Natuna'}.
          </p>
        </div>
      </section>

      {/* Grid Daftar Fasilitas dengan Pop-up Modal */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-14">
        <FacilityGrid facilities={FACILITIES_DATA} />
      </main>

      <Footer settings={settings} />
    </div>
  );
}