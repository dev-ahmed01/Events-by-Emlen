import { Button } from "@/elements/Button";

export default function NotFound() {
  return (
    <section className="container-emlen flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="t-eyebrow">404</p>
      <h1 className="t-h1 mt-3">We couldn&apos;t find that page.</h1>
      <p className="t-lead mt-4 max-w-md">The page may have moved. Let&apos;s get you back on track.</p>
      <div className="mt-8 flex gap-3">
        <Button href="/">Back to home</Button>
        <Button href="/services/" variant="secondary">Our services</Button>
      </div>
    </section>
  );
}
