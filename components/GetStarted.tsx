import { BOOKING_URL, STRIPE_PAYMENT_LINK, CONTACT_EMAIL } from "@/lib/links";

export default function GetStarted() {
  return (
    <section className="bg-gray-50 px-4 py-16 text-center sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-extrabold tracking-tight text-black sm:text-4xl">
          Ready to Get Started?
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm font-semibold text-black">
          I take on 2 to 3 new clients a month.
        </p>
        <p className="mx-auto mt-2 max-w-xl text-sm font-semibold text-lime-700">
          Prices go up Feb 1. Join by Jan 31 to lock in today&apos;s rate, including $400 a month for as long as you stay.
        </p>
        <p className="mx-auto mt-2 max-w-xl text-sm text-gray-600">
          Backed by My Commitment to You: lose at least 10% of your body weight in 6 months, or I coach you free until you do.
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
          $3,250 enrollment (covers your customized program and your first
          month of coaching), then $400/month from month 2. Most clients stay
          on my roster for 8 to 12 months or longer. Coaching
          for two is $5,250, then $650/month for both of you. These prices
          go up Feb 1 ($3,750 and $450/month solo, $6,000 and $725/month for
          two).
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
