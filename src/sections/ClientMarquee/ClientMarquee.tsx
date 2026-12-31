import { CLIENTS, type Client } from "@/content/clients";

function LogoChip({ client }: { client: Client }) {
  const isMark = client.logoType === "mark";
  return (
    <a
      href={client.website}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={client.name}
      className="ee-client-logo-link mx-4 flex h-[74px] min-w-[210px] items-center justify-center gap-3 px-7 transition-opacity duration-200 hover:opacity-75 focus-visible:opacity-75"
    >
      {!client.logoAsset ? (
        <span className="font-[family-name:var(--font-heading)] text-[16px] font-bold tracking-[-0.02em] text-ink">
          {client.name}
        </span>
      ) : isMark ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={client.logoAsset} alt="" className="h-9 w-9 shrink-0 rounded-[7px] object-contain" />
          <span className="font-[family-name:var(--font-heading)] text-[16px] font-bold tracking-[-0.02em] text-ink whitespace-nowrap">
            {client.name}
          </span>
        </>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={client.logoAsset} alt={client.altText} className="max-h-9 w-auto object-contain" />
      )}
    </a>
  );
}

export function ClientMarquee() {
  return (
    <section aria-labelledby="clients-heading" className="border-y border-line bg-white py-14">
      <div className="container-emlen">
        <p id="clients-heading" className="t-eyebrow mb-7 text-center">Our Clients</p>
      </div>
      <div className="relative overflow-hidden" aria-hidden={false}>
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
        <div className="marquee-track" role="list" aria-label="Our clients">
          {CLIENTS.map((c) => (
            <div role="listitem" key={c.name}><LogoChip client={c} /></div>
          ))}
          {/* duplicate for seamless loop — hidden from a11y tree */}
          {CLIENTS.map((c) => (
            <div aria-hidden="true" key={`dup-${c.name}`}><LogoChip client={c} /></div>
          ))}
        </div>
      </div>
    </section>
  );
}
