const faqs = [
  {
    question: "What if I travel a lot or have an unpredictable schedule?",
    answer:
      "That's exactly what the Weekly Average Approach is built for. One bad day, one travel week, one chaotic month at work: none of it derails you, because we're tracking weekly averages. My most successful clients have transformed their physiques while navigating work trips, vacations, family responsibilities, and packed social calendars. They don't wait until “when things calm down” (let's be honest, that never happens). The plan we build fits into the life you already have.",
  },
  {
    question:
      "I've tried diets and coaches before and it didn't stick. Why would this be different?",
    answer:
      "We build systems and habits into your day to day routine, then execute them together long enough to make them part of your identity. That's what keeps the weight off after the first 12 weeks. And you have a real person (me) who will not let you fall off track.",
  },
  {
    question: "Do I need a gym, or special equipment?",
    answer:
      "No. Your training program is built around whatever you actually have access to: a full gym, a home setup, a hotel gym on the road, whatever. I ask about your equipment and experience upfront specifically so the program fits your reality. And if it needs to be adjusted along the way due to trips or changes in gym access, we do that in real time.",
  },
  {
    question: "How long should I plan on?",
    answer:
      "Most clients stay on my roster for 8 to 12 months or longer, and I have a couple who've been with me for over 2 years. Real transformations take time (none of the client wins you're reading about happened in a few weeks). Your first month is included in enrollment, then coaching is $400 a month for as long as you'd like to remain on the roster. On Feb 1 enrollment goes up to $3,750 and coaching to $450 a month. Join by Jan 31 and you keep $400 a month for as long as you stay. Current clients keep the rate they have.",
  },
  {
    question: "How much time does this actually take each week?",
    answer:
      "Less than most people expect. Your weekly check-in takes about 15 minutes to fill out. I send back a 5 to 10 minute Loom video for you to watch whenever it suits you. Live calls are entirely optional and on your schedule: some clients talk to me weekly, some barely need to. The actual time cost is showing up for your workouts and planning your nutrition, which you're already spending time on today, just without enough of a system behind it.",
  },
  {
    question:
      "How is this different from a macro-tracking app or a generic online coach?",
    answer:
      "An app doesn't build you a custom training, nutrition and mental fitness program, provide feedback on your form, or record you a personal video every week. A generic coach isn't checking in on you daily, giving you unlimited access to their calendar, or partnering with a hospital system to get you real performance data like VO2 max and metabolic rate testing. This is what a monthly app subscription can't replicate: an actual person, personally invested in your specific result.",
  },
];

export default function FAQ() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-black sm:text-4xl">
          Frequently Asked Questions
        </h2>

        <div className="mt-10 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-black/10 bg-white p-4 sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 marker:hidden [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-bold text-black sm:text-lg">
                  {faq.question}
                </h3>
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-lime-400 text-lg font-bold text-black transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-base text-gray-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
