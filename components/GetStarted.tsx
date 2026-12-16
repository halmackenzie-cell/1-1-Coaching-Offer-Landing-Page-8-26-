import { BOOKING_URL, STRIPE_PAYMENT_LINK, CONTACT_EMAIL } from "@/lib/links";

export default function GetStarted() {
  return (
    <section className="bg-gray-50 px-4 py-16 text-center sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-extrabold tracking-tight text-black sm:text-4xl">
          Ready to Get Started?
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm font-semibold text-black">
          I take on 2 to 3 new clients a month. Weekly Loom feedback and
          direct access only work if I keep my roster small.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={STRIPE_PAYMENT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full border-2 border-black px-8 py-4 text-base font-semibold text-black transition hover:bg-black hover:text-white sm:w-auto"
          >
            Enroll Now
          </a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full bg-black px-8 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-gray-800 sm:w-auto"
          >
            Book a Free Call
          </a>
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-base text-gray-600">
          $3,250 enrollment (covers your Blueprint and your first month of
          coaching), then $400/month from month 2. Most clients stay 6
          months or longer: that&apos;s when the big transformations show up. Coaching
          for two is $5,250, then $650/month for both of you.
        </p>

        <p className="mt-6 text-sm text-gray-600">
          Questions? Email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2">
            {CONTACT_EMAIL}
          </a>{" "}
          or text/call 914-522-2604.
        </p>
      </div>
    </section>
  );
}
