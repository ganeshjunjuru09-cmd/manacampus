import Link from 'next/link';
import { GraduationCap, ArrowRight, MapPin } from 'lucide-react';

const colleges = [
  {
    name: 'Andhra University',
    location: 'Visakhapatnam',
    distance: '3 km',
    type: 'Public University',
    image: 'https://images.pexels.com/photos/20200756/pexels-photo-20200756.jpeg?auto=compress&cs=tinysrgb&h=300&w=400',
  },
  {
    name: 'GITAM University',
    location: 'Visakhapatnam',
    distance: '8 km',
    type: 'Private University',
    image: 'https://images.pexels.com/photos/5147362/pexels-photo-5147362.jpeg?auto=compress&cs=tinysrgb&h=300&w=400',
  },
  {
    name: 'Vignan Institute of IT',
    location: 'Visakhapatnam',
    distance: '12 km',
    type: 'Engineering College',
    image: 'https://images.pexels.com/photos/37145891/pexels-photo-37145891.jpeg?auto=compress&cs=tinysrgb&h=300&w=400',
  },
];

export function CollegesNearYou() {
  return (
    <section className="bg-card/40">
      <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-foreground sm:text-xl">
              Colleges Near You
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Explore colleges in and around your area
            </p>
          </div>
          <Link
            href="/students#admissions"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary transition hover:gap-2"
          >
            View All Colleges
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {colleges.map((college) => (
            <Link
              key={college.name}
              href="/students"
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition hover:border-primary/20 hover:shadow-md"
            >
              <div className="relative h-28 w-full overflow-hidden sm:h-32">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={college.image}
                  alt={college.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-2 top-2 rounded bg-white/90 px-2 py-0.5 text-2xs font-medium text-foreground backdrop-blur-sm">
                  {college.type}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 p-3">
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-foreground">{college.name}</h3>
                  <div className="mt-0.5 flex items-center gap-2 text-2xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {college.location}
                    </span>
                    <span className="rounded bg-muted px-1.5 py-0.5">{college.distance}</span>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary transition group-hover:gap-1.5">
                  View Details
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-3 text-2xs text-muted-foreground/70">
          College information shown for discovery purposes. Verify details with official sources.
        </p>
      </div>
    </section>
  );
}
