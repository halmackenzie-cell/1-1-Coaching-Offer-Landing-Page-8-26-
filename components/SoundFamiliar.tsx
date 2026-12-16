const symptoms = [
  "You lost the first chunk on your own. Now the scale won't budge.",
  "You're in the gym 3 or 4 days a week and you still look about the same with your shirt off.",
  "Client dinners, work trips and the kids eat up every free hour you've got.",
  "Every program wants you to quit drinking, and you're not about to order seltzer at the bar.",
  "You eat \"pretty healthy\" and have no clue how many calories that actually is.",
];

export default function SoundFamiliar() {
  return (
    <section className="bg-gray-50 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-black sm:text-4xl">
          Sound Familiar?
        </h2>
        <ul className="mt-10 space-y-4">
          {symptoms.map((s) => (
            <li
              key={s}
              className="rounded-xl border border-black/10 bg-white p-4 text-base text-gray-700 sm:p-5 sm:text-lg"
            >
              {s}
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 max-w-2xl text-center text-base font-semibold text-black sm:text-lg">
          If 2 or more of those hit home, you&apos;re exactly who I built
          this for. I was that guy too.
        </p>
      </div>
    </section>
  );
}
