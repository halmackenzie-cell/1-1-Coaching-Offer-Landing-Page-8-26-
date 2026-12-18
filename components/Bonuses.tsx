const bonuses = [
  {
    worry: "\u201cI\u2019m not giving up drinking.\u201d",
    title: "Your Drinking Game Plan",
    description:
      "A weekly drink target (usually up to about 10) with room for the big nights: weddings, golf trips, client dinners. You stay social and the scale still moves.",
  },
  {
    worry: "\u201cI eat out 4 nights a week for work.\u201d",
    title: "Hal the Health Coach AI, including my Menu Analyzer",
    description:
      "Snap a menu and get the best order at any restaurant in seconds. You also get my AI Nutrition Coach and Fitness Coach, trained on my approach, for answers any time of day for as long as you're a client.",
  },
  {
    worry: "\u201cWill losing weight actually fix my health?\u201d",
    title: "Your Executive Health Scorecard",
    description:
      "Upload your labs, DEXA or VO2 max results (or type them in) and my scorecard grades the 8 markers that matter most for a long, healthy life: VO2 max, blood pressure, ApoB and lipids, HbA1c, waist-to-height ratio, visceral fat and lean mass. You see exactly where you stand, which markers to work on first and the habits that move several of them at once. Retest and track your progress over time.",
  },
];

export default function Bonuses() {
  return (
    <section className="bg-gray-50 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-black sm:text-4xl">
          Your Bonuses
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base text-gray-600 sm:text-lg">
          Built for the 3 things I hear on almost every call, right before
          someone decides.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {bonuses.map((b) => (
            <div key={b.title} className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
              <p className="text-sm font-semibold italic text-gray-500">{b.worry}</p>
              <h3 className="mt-3 text-lg font-bold text-black">{b.title}</h3>
              <p className="mt-3 text-base text-gray-600">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
