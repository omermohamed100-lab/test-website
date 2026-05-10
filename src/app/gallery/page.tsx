import { db } from '@/lib/db';

export default async function GalleryPage() {
  const items = await db.galleryItem.findMany({
    orderBy: { createdAt: 'desc' },
  });

  const categories = Array.from(new Set(items.map((i) => i.category)));

  return (
    <div className="flex-grow bg-slate-50 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-brand-900 mb-3">Initiatives Gallery</h1>
          <p className="text-gray-600 max-w-2xl">
            Browse through moments captured during our past training sessions, workshops,
            conferences, and community outreach initiatives.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <p className="text-gray-500">No gallery images have been added yet.</p>
          </div>
        ) : (
          <>
            {categories.map((cat) => {
              const catItems = items.filter((i) => i.category === cat);
              return (
                <div key={cat} className="mb-12">
                  <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <span className="h-px flex-grow bg-gray-200" />
                    {cat}
                    <span className="h-px flex-grow bg-gray-200" />
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {catItems.map((item) => (
                      <div key={item.id} className="group relative aspect-square rounded-xl overflow-hidden bg-gray-100 shadow-sm">
                        <img
                          src={item.imageUrl}
                          alt={item.caption || cat}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {item.caption && (
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <p className="text-white text-xs leading-snug">{item.caption}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}
