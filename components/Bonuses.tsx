const bonuses = [
  {
    worry: "\u201cWill losing weight actually fix my health?\u201d",
    title: "Your Executive Health Scorecard",
    image: "/bonuses/scorecard.png",
    imageAlt: "Executive Health Scorecard summary: markers graded, top priorities and the habits that improve them",
    description:
      "Upload your labs, DEXA or VO2 max results (or type them in) and my scorecard grades the 8 markers that matter most for a long, healthy life: VO2 max, blood pressure, ApoB and lipids, HbA1c, waist-to-height ratio, visceral fat and lean mass. You see exactly where you stand, which markers to work on first and the habits that move several of them at once. Retest and track your progress over time.",
  },
  {
    worry: "\u201cI eat out 4 nights a week for work.\u201d",
    title: "Hal the Health Coach AI",
    image: "/bonuses/menu-analyzer.png",
    imageAlt: "My Menu Analyzer: send a menu photo or restaurant name and get the 3 best picks",
    description:
      "Snap a menu and my Menu Analyzer gives you the best order at any restaurant in seconds. My AI Fitness Coach answers your training questions any time of day. And I'm building a whole suite of new tools over the coming months: you get every one as it's released.",
  },
  {
    worry: "\u201cI\u2019m not giving up drinking.\u201d",
    title: "Your Drinking Game Plan",
    image: "/bonuses/drink-less-guide.png",
    imageAlt: "Drink Less Without Quitting, Hal's guide",
    description:
      "Built on my Drink Less Without Quitting system, the same one I used to go from 25+ drinks a week to 5 to 10 and still get lean. We set your weekly target and drinking days, plan around client dinners and big nights, cut the throwaway drinks and track it with my 4-week tracker. You stay social and the scale still moves.",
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
        <div className="mt-12 space-y-10">
          {bonuses.map((b, i) => (
            <div
              key={b.title}
              className={`flex flex-col gap-8 rounded-2xl border border-black/10 bg-white p-6 sm:p-10 md:items-center ${
                i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
              }`}
            >
              {"image" in b && b.image && (
                <div className="md:w-1/2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.image} alt={b.imageAlt} className="w-full rounded-xl border border-black/10" />
                </div>
              )}
              <div className="md:w-1/2">
                <p className="text-base font-semibold italic text-gray-500">{b.worry}</p>
                <h3 className="mt-3 text-xl font-bold text-black sm:text-2xl">{b.title}</h3>
                <p className="mt-3 text-base text-gray-600 sm:text-lg">{b.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
