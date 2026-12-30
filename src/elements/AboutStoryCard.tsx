import Image from "next/image";
import Link from "next/link";

export type AboutStoryCardContent = {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
};

/** WE office-option card structure, re-used for the three About service pillars. */
export function AboutStoryCard({ card }: { card: AboutStoryCardContent }) {
  return (
    <article className="ee-about-solution-card group relative isolate overflow-hidden">
      <Image
        src={card.image}
        alt={card.imageAlt}
        fill
        sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
        className="ee-about-solution-photo object-cover"
        style={{ objectPosition: card.imagePosition ?? "center" }}
      />
      <div className="ee-about-solution-glass">
        <h3 className="ee-about-solution-title">{card.title}</h3>
        <p className="ee-about-solution-copy">{card.body}</p>
        <Link className="ee-about-solution-cta" href="/contact/">
          <span>Enquire now</span>
          <span aria-hidden="true" className="text-[20px] leading-none">›</span>
        </Link>
      </div>
    </article>
  );
}
