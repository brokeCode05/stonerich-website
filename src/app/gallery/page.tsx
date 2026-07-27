'use client';

import { useState, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import { galleryItems, galleryCategories } from '@/data/gallery';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(
    () =>
      activeCategory === 'all'
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = '';
  };

  const goToPrev = () => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev === 0 ? filteredItems.length - 1 : prev - 1) : null
    );
  };

  const goToNext = () => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev === filteredItems.length - 1 ? 0 : prev + 1) : null
    );
  };

  return (
    <>
      <PageHeader
        title="Gallery"
        description="Explore our collection of stone materials, textures, and completed installations. Browse by category to find inspiration for your next project."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Gallery', href: '/gallery' },
        ]}
      />

      {/* Category Filters */}
      <section className="bg-light-gray border-b border-gray-100 sticky top-[72px] z-20">
        <div className="container-main">
          <div className="flex flex-wrap gap-2 py-4">
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  activeCategory === cat.id
                    ? 'bg-deep-red text-white shadow-sm'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-deep-red/30 hover:text-deep-red'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="section-padding bg-white">
        <div className="container-main">
          {filteredItems.length === 0 ? (
            <div className="text-center py-16">
              <ImageIcon size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">No images found in this category.</p>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 [&>div]:break-inside-avoid">
              {filteredItems.map((item, index) => {
                let aspectClass = 'aspect-[4/3]';
                if (item.span === 'tall') aspectClass = 'aspect-[3/4]';
                else if (item.span === 'wide') aspectClass = 'aspect-[16/9]';
                else if (item.span === 'large') aspectClass = 'aspect-[4/3]';

                return (
                  <div
                    key={item.id}
                    className={`mb-4 rounded-md overflow-hidden bg-gray-100 group cursor-pointer ${aspectClass} ${
                      item.span === 'large' ? 'sm:mb-4' : ''
                    }`}
                    onClick={() => openLightbox(index)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openLightbox(index);
                      }
                    }}
                  >
                    <div
                      className="w-full h-full bg-cover bg-center transition-all duration-500 group-hover:scale-105"
                      style={{
                        backgroundColor: item.bgColor,
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")`,
                      }}
                    />
                    {/* Hover overlay with info */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="text-sm font-semibold text-white mb-0.5">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-300 line-clamp-1">
                          {item.description}
                        </p>
                        <span className="inline-block mt-2 text-[10px] font-medium uppercase tracking-wider text-deep-red">
                          Click to view
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {filteredItems.length > 0 && (
            <p className="text-center text-xs text-gray-400 mt-8">
              Showing {filteredItems.length} image{filteredItems.length !== 1 ? 's' : ''}
              {activeCategory !== 'all' && (
                <>
                  {' '}in <span className="font-medium text-gray-500">{galleryCategories.find((c) => c.id === activeCategory)?.label}</span>
                </>
              )}
            </p>
          )}
        </div>
      </section>

      {/* CTA */}
      <Section variant="dark">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Want to See More?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Visit our location to see our full range of stone materials in person.
            Our team can also show you samples and portfolio images tailored to
            your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary">
              Visit Us
            </Button>
            <Button href="/products" variant="secondary">
              Browse Products
            </Button>
          </div>
        </div>
      </Section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Close lightbox"
          >
            <X size={20} />
          </button>

          {/* Counter */}
          <span className="absolute top-6 left-6 text-sm text-white/60 font-medium">
            {lightboxIndex + 1} / {filteredItems.length}
          </span>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); goToPrev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>

          {/* Image Container */}
          <div
            className="max-w-4xl w-[90vw] max-h-[80vh] rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full h-full flex flex-col items-center">
              <div
                className="w-full aspect-[4/3] rounded-md bg-cover bg-center"
                style={{
                  backgroundColor: filteredItems[lightboxIndex].bgColor,
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")`,
                }}
              />
              <div className="mt-4 text-center">
                <h3 className="text-white font-heading text-lg font-semibold">
                  {filteredItems[lightboxIndex].title}
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  {filteredItems[lightboxIndex].description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
