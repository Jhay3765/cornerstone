// app/components/UpcomingEvents.tsx
import Link from "next/link";

const events = [
  {
    badge: "Every Sunday",
    title: "Sunday Worship",
    time: "9:00 AM & 11:00 AM",
    description:
      "Join us for inspiring worship, biblical teaching, and meaningful fellowship.",
    location: "In-Person",
  },
  {
    badge: "Every Wednesday",
    title: "Bible Study",
    time: "7:00 PM",
    description:
      "Dive deeper into God’s Word with our weekly Bible study groups.",
    location: "In-Person",
  },
  {
    badge: "Every Friday",
    title: "Youth Group",
    time: "6:30 PM",
    description:
      "Fun, faith-building activities for middle and high school students.",
    location: "Onsite",
  },
];

export default function UpcomingEvents() {
  return (
    <section className="w-full   py-24">
      <div className="mx-auto ">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-4xl font-bold tracking-tight">
              Upcoming Events
            </h2>
            <p className="mt-2 max-w-xl text-neutral-600">
              Join us for worship, growth, and community throughout the week.
            </p>
          </div>

          <Link
            href="/events"
            className="text-sm font-semibold uppercase tracking-wide text-neutral-900 hover:opacity-70"
          >
            View All Events →
          </Link>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div
              key={event.title}
              className="relative flex min-h-[260px] flex-col justify-between rounded-2xl border-2 border-black bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Badge */}
              <span className="inline-block w-fit rounded-full bg-black px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                {event.badge}
              </span>

              {/* Content */}
              <div className="mt-6 space-y-2">
                <h3 className="text-2xl font-bold leading-tight">
                  {event.title}
                </h3>
                <p className="text-sm font-semibold text-neutral-700">
                  {event.time}
                </p>
                <p className="text-sm text-neutral-600">{event.description}</p>
              </div>

              {/* Footer */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
