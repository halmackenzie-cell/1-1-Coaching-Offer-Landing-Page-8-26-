import { BOOKING_URL, STRIPE_PAYMENT_LINK, STRIPE_COUPLES_LINK } from "@/lib/links";

const blueprint = [
  "Fix My Habits Audit: you tell me how you eat, drink, train, sleep and work, and I send back direct, line-by-line fixes",
  "Nutrition targets, customized to your goals and timeline",
  "Sample meal plan and grocery list built around the food and restaurants you already eat",
  "Custom training program built around your schedule, equipment and injury history, with video demos for every exercise",
  "45-minute kickoff call to walk through the whole plan",
  "Recipe library plus my guides for eating out and travel",
];

const monthOne = [
  "Weekly check-ins (about 10 minutes to fill out) with a personal Loom video back from me",
  "Full access to my coaching app: the complete curriculum, daily accountability and direct messaging",
  "Unlimited strategy calls, on your schedule",
  "Every perk listed above",
];

function Check() {
  return (
    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-lime-400">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-3.5 w-3.5 text-black">
        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base text-gray-600">
          <Check />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-black sm:text-4xl">
          What Your Enrollment Covers
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base text-gray-600 sm:text-lg">
          $3,250 gets you your Blueprint (the full custom plan, built in your
          first 2 weeks) and your first month of 1:1 coaching. From month 2,
          ongoing coaching is $400 a month.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-black/10 p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-widest text-lime-700">Part 1</p>
            <h3 className="mt-1 text-xl font-bold text-black">Your Blueprint</h3>
            <p className="mt-1 text-sm font-semibold text-gray-500">About 5 hours of my time: a $1,250 value</p>
            <List items={blueprint} />
          </div>
          <div className="rounded-2xl border border-black/10 p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-widest text-lime-700">Part 2</p>
            <h3 className="mt-1 text-xl font-bold text-black">Ongoing Monthly Coaching</h3>
            <p className="mt-1 text-sm font-semibold text-gray-500">About 4.5 hours of my time a month: a $1,125 value</p>
            <List items={monthOne} />
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-2xl rounded-2xl bg-black p-6 text-center sm:p-8">
          <p className="text-sm font-bold uppercase tracking-widest text-lime-400">The math, at my $250/hour rate</p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-3xl font-extrabold text-white">~$8,000</p>
              <p className="mt-1 text-sm text-gray-300">of my time over 6 months (Blueprint + 6 months of coaching)</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-lime-400">$5,250</p>
              <p className="mt-1 text-sm text-gray-300">what you pay over those 6 months ($3,250, then $400 a month)</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-400">
            Most clients stay 6 months or longer. The app, the curriculum and every perk above come on top.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-black/10 p-6 sm:p-8">
          <h3 className="text-lg font-bold text-black sm:text-xl">My Commitment to You</h3>
          <p className="mt-3 text-base text-gray-700">
            Complete every weekly check-in and follow your plan at least 90%
            of the time for 6 months. If you haven&apos;t lost at least 10% of
            your starting body weight (that&apos;s 20 lbs if you start at 200),
            I&apos;ll coach you free until you do.
          </p>
          <p className="mt-3 text-sm italic text-gray-500">
            Starting lean and focused on recomp or building muscle? We&apos;ll
            agree on your 6-month target on your kickoff call (waist, body fat
            or strength) and put it in writing.
          </p>
        </div>


        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={STRIPE_PAYMENT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full border-2 border-black px-8 py-4 text-base font-semibold text-black transition hover:bg-black hover:text-white sm:w-auto"
          >
            Enroll Now: $3,250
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

        {/* Couples */}
        <div className="mx-auto mt-20 max-w-3xl rounded-2xl border-2 border-lime-400 bg-black p-6 text-center sm:p-10">
          <span className="inline-block rounded-full bg-lime-400 px-4 py-1 text-xs font-bold uppercase tracking-widest text-black sm:text-sm">
            Coaching for Two
          </span>
          <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
            Doing This With Your Partner?
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-300">
            Same kitchen, same calendar, same Friday night pizza. When you
            both have a plan, it gets a lot easier to stick to it. You each
            get your own Blueprint (your bodies and goals are different) and
            your own weekly check-ins and Loom videos, and I build the meals
            and grocery list around how your household actually eats.
          </p>
          <div className="mx-auto mt-6 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-3xl font-extrabold text-lime-400">$5,250</p>
              <p className="mt-1 text-sm text-gray-300">
                enrollment for both of you (2 Blueprints + month 1)
              </p>
            </div>
            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-3xl font-extrabold text-lime-400">$650/mo</p>
              <p className="mt-1 text-sm text-gray-300">for both of you, from month 2</p>
            </div>
          </div>
          <p className="mx-auto mt-4 max-w-xl text-sm text-gray-400">
            Two separate enrollments would be $6,500 up front and $800 a
            month. Coaching together saves you $1,250 to start and $150
            every month after.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={STRIPE_COUPLES_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full bg-lime-400 px-8 py-4 text-base font-semibold text-black transition hover:bg-lime-300 sm:w-auto"
            >
              Enroll Together: $5,250
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full border-2 border-white px-8 py-4 text-base font-semibold text-white transition hover:bg-white hover:text-black sm:w-auto"
            >
              Book a Call Together
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
