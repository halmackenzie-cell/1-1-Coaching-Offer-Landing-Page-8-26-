import TestimonialImage from "@/components/TestimonialImage";
import VideoTestimonial from "@/components/VideoTestimonial";

const videoTestimonials = [
  {
    name: "Mike S.",
    youtubeId: "8jpxIBeGYOE",
    aspect: "aspect-[9/16]",
    title: "Real Estate Private Equity",
    description:
      "“Hal's greatest strength is that he created a program that works for the everyday person. He's not a body builder or professional athlete. He's a regular dude with a finance job that transformed his health and body without taking away his ‘life’. I lost 15 pounds (10% of weight) in 3 months with Hal. I gained strength, energy, and most importantly habits. His coaching has made a life long impact to me.”",
  },
  {
    name: "Pete L.",
    youtubeId: "Gns05loOkns",
    description:
      "Pete has lost 40 pounds and 5 inches off his waist since he signed up for coaching. He lost 25 pounds while working together and has since dropped another 15 lbs on his own while continuing to execute the same program we put in place. Pete is now at a weight he hasn't seen since high school and isn't stopping anytime soon. The healthy habits we rebuilt together are becoming a part of his identity.",
  },
  {
    name: "Scott C.",
    youtubeId: "7hRiJ33eZPI",
    description:
      "Scott lost over 25 lbs in 5 months and significantly increased his energy levels while tackling vacations, work trips, and a busy social life with his wife and two kids.",
  },
];

export function HalStory() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Hal's transformation */}
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-2xl font-extrabold tracking-tight text-black sm:text-4xl">
            I Am Client #1
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-base text-gray-600">
            After a decade of bad habits in my 20&apos;s compounding, I peaked
            at 242 lbs in my early 30s. Over the next few years I lost 67
            lbs. Then I ran an 11-month muscle building phase (up 22 lbs, 16
            of it lean mass), a 6-month cut (down 23 lbs) and a reverse diet.
            I ended at about the same scale weight with a completely
            different body. All while starting a family, running the most
            stressful quarter of my finance career and building this
            business on the side.
          </p>
          <div className="mt-8">
            <p className="text-center text-base font-semibold uppercase tracking-wide text-gray-500">
              Before
            </p>
            <div className="mt-4 grid grid-cols-3 gap-4 sm:gap-6">
              <TestimonialImage
                src="/testimonials/hal-before-restaurant.jpg"
                alt="Hal before his transformation, photo 1"
                aspect="aspect-[3/4]"
              />
              <TestimonialImage
                src="/testimonials/hal-before-2.jpg"
                alt="Hal before his transformation, photo 2"
                aspect="aspect-[3/4]"
              />
              <TestimonialImage
                src="/testimonials/hal-before-3.jpg"
                alt="Hal before his transformation, photo 3"
                aspect="aspect-[3/4]"
              />
            </div>
          </div>

          <div className="mt-10">
            <p className="text-center text-base font-semibold uppercase tracking-wide text-gray-500">
              After
            </p>
            <div className="mt-4 grid grid-cols-3 gap-4 sm:gap-6">
              <TestimonialImage
                src="/testimonials/hal-after-1.jpg"
                alt="Hal after his transformation, photo 1"
                aspect="aspect-[3/4]"
              />
              <TestimonialImage
                src="/testimonials/hal-after-2.jpg"
                alt="Hal after his transformation, photo 2"
                aspect="aspect-[3/4]"
              />
              <TestimonialImage
                src="/testimonials/hal-after-3.jpg"
                alt="Hal after his transformation, photo 3"
                aspect="aspect-[3/4]"
              />
            </div>
          </div>

          <div className="mt-10 text-center">
            <h3 className="text-xl font-bold text-black sm:text-2xl">
              Lost <span className="text-lime-700">67 lbs</span>, then went
              through intentional muscle building and fat loss phases,
              building the body of a superhero.
            </h3>
            <p className="mt-3 text-base text-gray-600">
              &quot;I test everything on myself first, then teach it.&quot;
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export function ClientWins() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Client results */}
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-black sm:text-4xl">
          Client Wins
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base text-gray-600 sm:text-lg">
          My average client loses at least 20 lbs in their first 6 months,
          and learns how to keep it off for life.
        </p>
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-3">
          <div className="rounded-2xl border border-black/10 p-6">
            <div className="grid grid-cols-1 gap-4">
              <TestimonialImage
                src="/testimonials/chris-d-front.png"
                alt="Chris D. front-facing before and after"
              />
              <TestimonialImage
                src="/testimonials/chris-d-side.png"
                alt="Chris D. side-facing before and after"
              />
            </div>
            <h3 className="mt-5 text-lg font-bold text-black">
              Chris D. (&quot;The Hurricane&quot;)
            </h3>
            <p className="mt-3 text-base italic text-gray-600">
              Full body recomposition (losing fat and building muscle at
              the same time) in about 5 months.
            </p>
            <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-xl bg-gray-100">
              <iframe
                src="https://www.youtube.com/embed/1Yoa0Goc9lg"
                title="Chris D. testimonial video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-black/10 p-6">
            <TestimonialImage
              src="/testimonials/yuriy-before-after-2026.jpg"
              alt="Yuriy A. before and after, April 2025 and September 2026"
            />
            <h3 className="mt-5 text-lg font-bold text-black">Yuriy A.</h3>
            <p className="mt-2 text-sm font-semibold text-lime-700">
              Lost 34.3 lbs, then moved into maintenance and muscle
              building
            </p>
            <p className="mt-3 text-base italic text-gray-600">
              &quot;Just feel so good when that 4th exercise is done for the
              week... mentally nice to know that if you really prioritize
              something and stay disciplined with habits to make that
              priority happen you can do it. Useful in some of the other
              non-fitness work I am doing... so decisions compound.&quot;
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 p-6">
            <TestimonialImage
              src="/testimonials/sammi-fitting-vs-wedding.jpg"
              alt="Sammi P. at her first dress fitting and on her wedding day"
            />
            <h3 className="mt-5 text-lg font-bold text-black">Sammi P.</h3>
            <p className="mt-2 text-sm font-semibold text-lime-700">
              30 lbs on her own, then 25 more with Hal
            </p>
            <p className="mt-3 text-base italic text-gray-600">
              She lost the first 30 lbs herself, then the scale stopped
              moving. Sammi committed to my Weekly Average Approach and her
              customized plan built around her life, and she dropped 25 more
              before her wedding day.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export function MoreClientWins() {
  return (
    <section className="bg-gray-50 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* More client wins - video only */}
        <div>
          <h3 className="text-center text-xl font-bold text-black sm:text-2xl">
            More Client Wins
          </h3>
          <div className="mt-10 grid grid-cols-1 items-start gap-8 sm:grid-cols-2">
          <div className="rounded-2xl border border-black/10 p-6">
            <TestimonialImage
              src="/testimonials/ben-b-before-after.png"
              alt="Ben B. before and after transformation"
            />
            <h3 className="mt-4 text-center text-lg font-bold text-black">
              Ben B. (&quot;Benny the Beast&quot;)
            </h3>
            <p className="mt-3 text-base italic text-gray-600">
              &quot;Working with Hal changed my life, and I&apos;ll be
              forever grateful to him for that. By following his program I
              lost 28lbs while gaining a tremendous amount of energy and
              confidence. Hal&apos;s coaching equipped me with a true
              understanding of how and what to eat and in a way that fits
              real life. It&apos;s so powerful that 10 months later, I
              haven&apos;t gained a single pound. Let that sink in. Hal&apos;s
              results are permanent. His approach is sustainable,
              empowering, and built for people that have tried everything
              else and are ready for a healthy and better life. I cannot
              recommend Hal enough!&quot;
            </p>
          </div>

            {videoTestimonials.map((v) => (
              <VideoTestimonial
                key={v.name}
                name={v.name}
                youtubeId={v.youtubeId}
                aspect={v.aspect}
                title={v.title}
                description={v.description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

