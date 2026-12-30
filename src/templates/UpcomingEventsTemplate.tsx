import { Hero } from "@/sections/Hero/Hero";
import { Button } from "@/elements/Button";
import { getUpcomingEvents } from "@/modules/events/function";

const FORMAT_LABEL: Record<string, string> = { IN_PERSON: "In-person", VIRTUAL: "Virtual", HYBRID: "Hybrid" };

export async function UpcomingEventsTemplate() {
  const events = await getUpcomingEvents();

  return (
    <>
      <Hero
        eyebrow="Upcoming Events"
        heading="Upcoming Events"
        subheading="Explore professional events, workshops and business experiences."
        minimal
      />

      <section className="container-emlen py-18 sm:py-24">
        {events.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-[30px] border border-line bg-paper p-10 text-center sm:p-14">
            <h2 className="t-h2">New events are on the way.</h2>
            <p className="t-lead mt-4">
              We&apos;re planning our upcoming programme. In the meantime, if you&apos;re organising an event of your own, we&apos;d be glad to help.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href="/contact/">Discuss Your Event</Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => (
              <article key={e.id} className="flex flex-col overflow-hidden rounded-[24px] border border-line bg-white shadow-card">
                <div className="aspect-[16/10] bg-charcoal" style={e.image ? { backgroundImage: `url('${e.image}')`, backgroundSize: "cover", backgroundPosition: "center" } : undefined} />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-red">
                    {new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(e.startAt))}
                    {" · "}{FORMAT_LABEL[e.format] ?? e.format}
                  </p>
                  <h3 className="mt-2 t-h3">{e.name}</h3>
                  {e.location && <p className="mt-1 text-[13px] text-mute">{e.location}</p>}
                  <p className="mt-2 flex-1 text-[14px] text-mute">{e.summary}</p>
                  {e.registerUrl && <Button href={e.registerUrl} variant="secondary" className="mt-4 h-[44px] self-start">More information</Button>}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
