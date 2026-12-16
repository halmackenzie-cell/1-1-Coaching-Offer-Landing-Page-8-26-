const steps = [
  {
    when: "Days 1 to 14",
    title: "Your customized program",
    body: "Fix My Habits Audit, kickoff call, your nutrition targets, custom meal plan, grocery list and training program. You're running the plan by the end of week 2.",
  },
  {
    when: "Weeks 3 to 6",
    title: "Your first 5 to 10 lbs",
    body: "Weekly check-ins dial the plan in around your real weeks: the work trips, the client dinners, the kids' birthday parties.",
  },
  {
    when: "Month 3",
    title: "Visibly leaner and stronger",
    body: "Your lifts are climbing, your clothes fit differently, and the habits stop feeling like effort. People start asking what you're doing.",
  },
  {
    when: "Month 6",
    title: "Down 20+ lbs, and you know how to keep it off",
    body: "You know what to order anywhere, how to handle a vacation and how to bounce back from a big weekend. This is where most clients set bigger goals: building muscle, hitting new PRs, getting even leaner.",
  },
  {
    when: "Month 6 and beyond",
    title: "Keep building",
    body: "Most clients stay on my roster for 8 to 12 months or longer, and a couple have been with me for over 2 years.",
  },
];

export default function Roadmap() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-black sm:text-4xl">
          Your First 6 Months, Step by Step
        </h2>
        <ol className="mt-12 space-y-8">
          {steps.map((s, i) => (
            <li key={s.when} className="flex gap-4 sm:gap-6">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-lime-400 text-lg font-bold text-black">
                {i + 1}
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-lime-700">{s.when}</p>
                <h3 className="mt-1 text-lg font-bold text-black sm:text-xl">{s.title}</h3>
                <p className="mt-2 text-base text-gray-600">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
