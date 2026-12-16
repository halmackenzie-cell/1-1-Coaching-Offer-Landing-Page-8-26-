import { BOOKING_URL, STRIPE_PAYMENT_LINK, PRICING_DISCLOSURE } from "@/lib/links";
import TestimonialImage from "@/components/TestimonialImage";

export default function Hero() {
  return (
    <section className="px-4 py-16 text-center sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <span className="inline-block rounded-full bg-lime-400 px-6 py-2 text-lg font-bold uppercase tracking-widest text-black sm:text-2xl">
          Peak Performance Program
        </span>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-black sm:text-5xl">
          Get Lean and Strong: Without Giving Up Your Career, Your Social
          Life, or Your Beer
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-gray-600 sm:text-lg">
          1:1 coaching for busy professionals over 30 who want to lose fat
          and build muscle without living in the gym or giving up the beer,
          pizza and nights out they love.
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
            <p className="mt-1 text-center text-sm text-gray-600">
              242 lbs, deep in a finance career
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
            <p className="mt-1 text-center text-sm text-gray-600">
              67 lbs down and jacked, all done while working in finance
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
          I take on 2 to 3 new clients a month. Weekly Loom feedback and
          direct access only work if I keep my roster small.
        </p>

        <p className="mt-4 text-sm text-gray-600">{PRICING_DISCLOSURE}</p>
      </div>
    </section>
  );
}
