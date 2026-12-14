import FadeIn from "./FadeIn";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-zinc-950 pt-40 pb-28">
        <FadeIn>
<div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-[1.2fr_0.8fr] lg:gap-20 lg:px-10">
        {/* Left Side */}
        <div>

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-zinc-400">
            J. Badi Training
          </p>

          <h1 className="text-5xl font-extrabold leading-tight text-white md:text-7xl">
            Evidence-Based
            <br />
            Personal Training.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-300">
            Personalized coaching built on exercise science to help you build
            strength, improve movement, and achieve lasting results. Every
            program is designed specifically for your goals, experience, and
            lifestyle.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#contact"
              className="rounded-full bg-white px-8 py-4 font-semibold text-black transition duration-300 hover:scale-105 hover:bg-zinc-200"
            >
              Schedule a Consultation
            </a>

            <a
              href="#services"
              className="rounded-full border border-zinc-600 px-8 py-4 font-semibold text-white transition duration-300 hover:border-white"
            >
              Explore Services
            </a>

          </div>

        </div>

        {/* Right Side */}
<div className="flex justify-center lg:justify-end">
  <div className="relative w-full max-w-sm overflow-hidden rounded-[32px] border border-zinc-700 shadow-2xl">

    <Image
      src="/images/hero.jpg"
      alt="J. Badi Training Coaching"
      width={600}
      height={750}
      priority
      className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
    />

  </div>
</div>

      </div>
      </FadeIn>
    </section>
  );
}