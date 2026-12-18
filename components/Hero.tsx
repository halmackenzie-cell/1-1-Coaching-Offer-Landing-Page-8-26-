import { BOOKING_URL, STRIPE_PAYMENT_LINK } from "@/lib/links";
import TestimonialImage from "@/components/TestimonialImage";

export default function Hero() {
  return (
    <section className="px-4 py-16 text-center sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <span className="inline-block rounded-full bg-lime-400 px-6 py-2 text-lg font-bold uppercase tracking-widest text-black sm:text-2xl">
          Peak Performance Program
        </span>
        <p className="mt-3 text-sm font-semibold uppercase tracking-widest text-gray-500">
          1:1 coaching for busy professionals over 30
        </p>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-black sm:text-5xl">
          Lose the Last 10 to 25 lbs Without Giving Up Beer, Pizza or
          Dinners Out
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-gray-600 sm:text-lg">
          My average client loses at least 20 lbs in their first 6 months,
          and learns how to keep it off for life.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-base font-semibold text-black sm:text-lg">
          15 years in finance. Ballooned to 242 lbs. Then lost 67. And then got jacked.
        </p>
        <p className="mx-auto mt-2 max-w-2xl text-base text-gray-600 sm:text-lg">
          All while moving up to an executive role and managing a team of
          5, starting a family, building this business on the side and
          keeping a real social life.
        </p>

        <div className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-6 sm:gap-10">
          <div>
            <p className="text-center text-sm font-semibold uppercase tracking-wide text-gray-500">
              Old Hal
            </p>
            <div className="mt-2">
              <TestimonialImage
                src="/testimonials/hal-before-1.jpg"
                alt="Hal before his transformation"
                aspect="aspect-[3/4]"
                objectPosition="top"
              />
            </div>
          </div>
          <div>
            <p className="text-center text-sm font-semibold uppercase tracking-wide text-gray-500">
              Current Hal
            </p>
            <div className="mt-2">
              <TestimonialImage
                src="/testimonials/hal-hero-after.jpg"
                alt="Hal after his transformation"
                aspect="aspect-[3/4]"
              />
            </div>
          </div>
        </div>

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

        <p className="mx-auto mt-4 max-w-xl text-sm font-semibold text-black">
          I take on 2 to 3 new clients a month.
        </p>
        <p className="mx-auto mt-2 max-w-xl text-sm font-semibold text-lime-700">
          Prices go up Feb 1. Join by Jan 31 to lock in today&apos;s rate, including $400 a month for as long as you stay.
        </p>
        <p className="mx-auto mt-2 max-w-xl text-sm text-gray-600">
          Backed by My Commitment to You: lose at least 10% of your body weight in 6 months, or I coach you free until you do.
        </p>
      </div>
    </section>
  );
}
