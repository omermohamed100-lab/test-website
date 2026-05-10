import { db } from '@/lib/db';

export default async function ActivitiesPage() {
  const activities = await db.activity.findMany({
    where: { isActive: true },
    orderBy: { date: 'desc' },
  });

  return (
    <div className="flex-grow bg-slate-50 py-10 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-900 mb-3">Activities &amp; Events</h1>
          <p className="text-gray-600 max-w-2xl text-sm sm:text-base">
            Stay engaged with the osteopathic community through our regular activities, including
            seminars, annual conferences, and community outreach programs.
          </p>
        </div>

        {activities.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <p className="text-gray-500">No upcoming activities at the moment. Check back soon.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {activities.map((activity) => (
              <div key={activity.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col sm:flex-row">
                {activity.imageUrl && (
                  <img
                    src={activity.imageUrl}
                    alt={activity.title}
                    className="w-full sm:w-48 h-44 sm:h-48 object-cover shrink-0"
                  />
                )}
                <div className="p-5 sm:p-6 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-medium text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full">
                      {new Date(activity.date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  </div>
                  <h2 className="font-bold text-gray-900 text-lg mb-2">{activity.title}</h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">{activity.description}</p>
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {activity.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
