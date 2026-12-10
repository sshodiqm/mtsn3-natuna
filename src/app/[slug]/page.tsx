import Link from 'next/link';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ChevronRight, Home } from 'lucide-react';

export const revalidate = 0;

interface DynamicPageProps {
  params: Promise<{ slug: string }>;
}

export default async function DynamicPublicPage({ params }: DynamicPageProps) {
  const { slug } = await params;

  // 1. Ambil data menu, pengaturan situs, daftar menu, dan slide utama secara bersamaan
  const [{ data: menu }, { data: settings }, { data: menus }, { data: heroSlides }] = await Promise.all([
    supabase.from('menus').select('*').eq('slug', slug).single(),
    supabase.from('site_settings').select('*').single(),
    supabase.from('menus').select('*').order('order_index'),
    supabase.from('hero_slides').select('image_url').order('order_index', { ascending: true }).limit(1),
  ]);

  if (!menu) {
    notFound();
  }

  // Cari nama menu induk (jika halaman ini adalah submenu, misal: Profil)
  const parentMenu = menu.parent_id
    ? menus?.find((m) => m.id === menu.parent_id)
    : null;

  // Tentukan gambar latar header (prioritas: banner khusus menu -> slide pertama -> hero_image_url -> default)
  const headerBgImage =
    menu.banner_url ||
    heroSlides?.[0]?.image_url ||
    settings?.hero_image_url ||
    'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200';

  // Bersihkan karakter &nbsp; agar pemotongan baris kata tetap rapi
  const cleanContent = menu.content ? menu.content.replace(/&nbsp;/g, ' ') : '';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar menus={menus || []} settings={settings} />

      {/* Header Banner Full-Width (Konsep MAN 1 Pekanbaru) */}
      <section className="relative w-full h-[280px] sm:h-[340px] flex items-center justify-center overflow-hidden bg-slate-900">
        {/* Gambar Latar Belakang Sekolah */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url(${headerBgImage})` }}
        />
        {/* Lapisan Overlay Gelap Gradasi agar Teks Mudah Dibaca */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-emerald-950/75 to-slate-950/85" />

        {/* Judul, Subjudul & Breadcrumb di Tengah Banner */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3 -mt-4">
          {/* Breadcrumb Navigasi */}
          <nav className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300/90 bg-white/10 backdrop-blur-sm px-3.5 py-1 rounded-full border border-white/10">
            <Link href="/" className="hover:text-white flex items-center gap-1 transition">
              <Home className="w-3 h-3" /> Beranda
            </Link>
            {parentMenu && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-white/50" />
                <span>{parentMenu.title}</span>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
            <span className="text-white font-semibold">{menu.title}</span>
          </nav>

          {/* Judul Utama Halaman */}
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
            {menu.title}
          </h1>

          {/* Subjudul Halaman */}
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto font-normal leading-relaxed drop-shadow-sm">
            {menu.subtitle || `Informasi resmi mengenai ${menu.title} — ${settings?.school_name || 'MTsN 3 Natuna'}.`}
          </p>
        </div>
      </section>

      {/* Kontainer Konten Utama (Mengambang Menumpuk Sedikit di Bawah Banner) */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 -mt-12 pb-16 relative z-20">
        <div className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200/80 border-t-4 border-t-emerald-600 shadow-lg">
          {cleanContent ? (
            <article
              style={{
                hyphens: 'none',
                WebkitHyphens: 'none',
                wordBreak: 'normal',
                overflowWrap: 'break-word',
              }}
              className="text-slate-800 text-sm sm:text-base leading-relaxed font-sans w-full [&>p]:mb-4 [&>h2]:text-xl [&>h2]:sm:text-2xl [&>h2]:font-bold [&>h2]:text-slate-900 [&>h2]:mt-8 [&>h2]:mb-3 [&>h2]:pl-3 [&>h2]:border-l-4 [&>h2]:border-emerald-500 [&>h3]:text-lg [&>h3]:font-semibold [&>h3]:mt-5 [&>h3]:mb-2 [&>ul]:list-disc [&>ul]:ml-6 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:ml-6 [&>ol]:mb-4 [&>a]:text-emerald-600 [&>a]:underline [&>img]:rounded-xl [&>img]:mx-auto [&>img]:my-5"
              dangerouslySetInnerHTML={{ __html: cleanContent }}
            />
          ) : (
            <div className="text-center py-12 text-slate-400 italic">
              Konten untuk halaman ini belum diisi oleh admin.
            </div>
          )}
        </div>
      </main>

      <Footer settings={settings} />
    </div>
  );
}