import FadeIn from "./FadeIn";
export default function About() {
  return (
    <section
      id="about"
      className="bg-zinc-950 py-28"
    >
        <FadeIn>
      <div className="mx-auto max-w-4xl px-6 text-center">

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-zinc-400">
          About
        </p>

        <h2 className="mb-8 text-5xl font-bold">
          Coaching Built Around You.
        </h2>

        <p className="mb-6">
  My approach to coaching is grounded in education, experience, and evidence-based training. Every exercise, progression, and program is designed with intention to help clients achieve safe, effective, and lasting results.
</p>

<p className="mb-6">
  I pride myself in being a coach who understands the discipline and consistency required to achieve meaningful results. Over the past eight years, I've worked with clients ranging from 13 to 90 years old, including in a physical therapy setting, giving me experience working with individuals of different abilities, backgrounds, and goals.
</p>

<p>
  No matter where you're starting, my priority is to provide personalized coaching built on trust, clear communication, and evidence-based training. My goal is to help you build strength, move with confidence, and achieve results that last.
</p>

      </div>
      <div className="mt-10 border-t border-zinc-800 pt-6">
  <div className="grid grid-cols-2 gap-4 text-center lg:grid-cols-4">

    <div>
      <p className="text-sm font-semibold text-white">
        8+ Years
      </p>
      <p className="text-xs text-zinc-500">
        Coaching Experience
      </p>
    </div>

    <div>
      <p className="text-sm font-semibold text-white">
        B.S. Kinesiology
      </p>
      <p className="text-xs text-zinc-500">
        CSUN
      </p>
    </div>

    <div>
      <p className="text-sm font-semibold text-white">
        ACE Certified
      </p>
      <p className="text-xs text-zinc-500">
        Fitness Instructor
      </p>
    </div>

    <div>
      <p className="text-sm font-semibold text-white">
        Bodybuilding
      </p>
      <p className="text-xs text-zinc-500">
        Competition Experience
      </p>
    </div>

  </div>
</div>
      </FadeIn>
    </section>
  );
}
