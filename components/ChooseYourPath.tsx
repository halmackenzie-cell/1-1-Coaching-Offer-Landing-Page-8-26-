import { BOOKING_URL, STRIPE_PAYMENT_LINK, STRIPE_PROGRAM_ONLY_LINK } from "@/lib/links";

type Tier = {
  name: string;
  price: string;
  priceNote: string;
  intro: string;
  items: string[];
  footnote?: string;
  priceAlert?: string;
  excluded?: string;
  featured?: boolean;
  cta: { label: string; href: string };
};

const tiers: Tier[] = [
  {
    name: "Customized Program Only",
    price: "$750",
    priceNote: "one time",
    intro: "Your plan, then you're on your own.",
    items: [
      "Fix My Habits Audit",
      "Nutrition targets, customized to your goals",
      "Custom training program",
      "Live kickoff call to walk through it",
    ],
    excluded: "Not included: weekly check-ins, Loom videos, the coaching app, messaging, strategy calls or bonuses.",
    footnote:
      "100% of it comes off your enrollment if you join the Peak Performance Program within 30 days.",
    cta: { label: "Buy Now: $750", href: STRIPE_PROGRAM_ONLY_LINK },
  },
  {
    name: "Peak Performance Program",
    price: "$3,250",
    priceNote: "enrollment, then $400/month from month 2",
    priceAlert: "Going up to $3,750 + $450/month on Feb 1. Join by Jan 31 and keep $400/month for as long as you stay.",
    intro: "Your plan, plus me in your corner every week until it sticks.",
    items: [
      "Your full customized program, including meal plan and grocery list",
      "Weekly check-ins with a personal Loom video from me",
      "My coaching app: curriculum, daily accountability and direct messaging",
      "Unlimited strategy calls, on your schedule",
      "All 3 bonuses",
      "My Commitment to You: lose 10% of your body weight in 6 months, or I coach you free until you do",
    ],
    featured: true,
    cta: { label: "Enroll Now: $3,250", href: STRIPE_PAYMENT_LINK },
  },
  {
    name: "Executive Program",
    price: "$25,000",
    priceNote: "for 6 months, then $400/month on the Peak Performance Program if you want to keep going",
    intro: "Everything in the Peak Performance Program, plus in-person training and a full set of health testing: bloodwork, DEXA and VO2 max.",
    items: [
      "60-minute in-person kickoff in NYC or Hoboken",
      "2 in-person training sessions a month: I come to your home, office or building gym, or we train at my gym in Hoboken",
      "Your own standing weekly call, held for you every week",
      "Full biomarker panel at the start and at month 6",
      "DEXA scan every 3 months",
      "VO2 max and resting metabolic rate testing at HSS, paid for",
      "Grocery store and kitchen walkthrough: we shop together and reset your pantry",
      "Travel game plans: send me your trip, I send back hotel workouts and the best orders at the restaurants you're booked into",
    ],
    footnote: "Limited to 2 clients at a time.",
    cta: { label: "Apply on a Call", href: BOOKING_URL },
  },
];

function Check({ dark }: { dark?: boolean }) {
  return (
    <span
      className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${
        dark ? "bg-lime-400" : "bg-gray-200"
      }`}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-3.5 w-3.5 text-black">
        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function ChooseYourPath() {
  return (
    <section id="choose" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-black sm:text-4xl">
          Choose Your Path
        </h2>
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={
                t.featured
                  ? "relative rounded-2xl border-2 border-lime-400 bg-black p-6 text-white shadow-xl sm:p-8 lg:-mt-4"
                  : "rounded-2xl border border-black/10 p-6 sm:p-8"
              }
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-lime-400 px-4 py-1 text-xs font-bold uppercase tracking-widest text-black">
                  Most clients choose this
                </span>
              )}
              <h3 className={`text-xl font-bold ${t.featured ? "text-white" : "text-black"}`}>{t.name}</h3>
              <p className={`mt-4 text-4xl font-extrabold ${t.featured ? "text-lime-400" : "text-black"}`}>
                {t.price}
              </p>
              <p className={`mt-1 text-sm ${t.featured ? "text-gray-300" : "text-gray-500"}`}>{t.priceNote}</p>
              {t.priceAlert && (
                <p className="mt-3 rounded-lg bg-lime-400/15 px-3 py-2 text-sm font-semibold text-lime-300">{t.priceAlert}</p>
              )}
              <p className={`mt-4 text-base font-semibold ${t.featured ? "text-white" : "text-black"}`}>{t.intro}</p>
              <ul className="mt-4 space-y-3">
                {t.items.map((item) => (
                  <li key={item} className={`flex gap-3 text-base ${t.featured ? "text-gray-200" : "text-gray-600"}`}>
                    <Check dark={t.featured} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {t.excluded && <p className="mt-4 text-sm text-gray-500">{t.excluded}</p>}
              {t.footnote && (
                <p className={`mt-4 text-sm italic ${t.featured ? "text-gray-400" : "text-gray-500"}`}>{t.footnote}</p>
              )}
              <a
                href={t.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  t.featured
                    ? "mt-8 block w-full rounded-full bg-lime-400 px-8 py-4 text-center text-base font-semibold text-black transition hover:bg-lime-300"
                    : "mt-8 block w-full rounded-full border-2 border-black px-8 py-4 text-center text-base font-semibold text-black transition hover:bg-black hover:text-white"
                }
              >
                {t.cta.label}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
