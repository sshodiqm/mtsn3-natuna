'use client';

import { useState, useEffect } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';

export interface FacilityItem {
  id: number;
  title: string;
  image: string;
  description: string;
}

interface FacilityGridProps {
  facilities: FacilityItem[];
}

export default function FacilityGrid({ facilities }: FacilityGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedFacility = selectedIndex !== null ? facilities[selectedIndex] : null;

  // Navigasi keyboard (Esc untuk tutup, Panah Kiri/Kanan untuk geser gambar)
  useEffect(() => {
    if (selectedIndex === null) return;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev !== null ? (prev + 1) % facilities.length : null));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev === 0 ? facilities.length - 1 : prev - 1) : null
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, facilities.length]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex(selectedIndex === 0 ? facilities.length - 1 : selectedIndex - 1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % facilities.length);
  };

  return (
    <>
      {/* Grid Daftar Fasilitas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {facilities.map((item, index) => (
          <div
            key={item.id}
            onClick={() => setSelectedIndex(index)}
            className="group bg-white rounded-2xl border border-slate-200/80 shadow-md hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.03] transition-all duration-300 ease-out flex flex-col overflow-hidden cursor-pointer"
          >
            {/* Frame Gambar Atas */}
            <div className="relative h-56 w-full overflow-hidden bg-slate-200">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
              />
              {/* Overlay tipis di bawah gambar */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-300" />

              {/* Ikon Indikator Klik Perbesar saat Hover */}
              <div className="absolute top-3 right-3 bg-black/55 backdrop-blur-sm text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                <ZoomIn className="w-4 h-4" />
              </div>
            </div>

            {/* Konten Teks Card */}
            <div className="p-6 flex-1 flex flex-col">
              <h2 className="text-xl font-bold text-slate-900 mb-2.5 group-hover:text-emerald-700 transition-colors">
                {item.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Pop-up Modal (Lightbox) Perbesar Gambar */}
      {selectedFacility && selectedIndex !== null && (
        <div
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          {/* Tombol Tutup (X) */}
          <button
            onClick={() => setSelectedIndex(null)}
            aria-label="Tutup pratinjau"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 bg-white/15 hover:bg-white/30 text-white p-2.5 rounded-full backdrop-blur-md transition"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Tombol Geser Sebelumnya */}
          <button
            onClick={handlePrev}
            aria-label="Fasilitas sebelumnya"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 bg-white/15 hover:bg-white/30 text-white p-2.5 sm:p-3 rounded-full backdrop-blur-md transition"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Tombol Geser Berikutnya */}
          <button
            onClick={handleNext}
            aria-label="Fasilitas berikutnya"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 bg-white/15 hover:bg-white/30 text-white p-2.5 sm:p-3 rounded-full backdrop-blur-md transition"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Kontainer Utama Modal */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-white/10 flex flex-col"
          >
            {/* Area Gambar Penuh */}
            <div className="relative bg-slate-900 flex items-center justify-center max-h-[68vh] overflow-hidden">
              <img
                src={selectedFacility.image}
                alt={selectedFacility.title}
                className="w-full max-h-[68vh] object-contain"
              />
              <span className="absolute bottom-3 right-3 bg-black/65 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">
                {selectedIndex + 1} / {facilities.length}
              </span>
            </div>

            {/* Judul & Deskripsi di Bawah Gambar */}
            <div className="p-5 sm:p-6 bg-white">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-1.5">
                {selectedFacility.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedFacility.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}