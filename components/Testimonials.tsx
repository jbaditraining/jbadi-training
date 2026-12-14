"use client";

import FadeIn from "./FadeIn";
import { Star } from "lucide-react";

const testimonials = [
  {
    goal: "Strength Training Client",
    quote:
      "Working with J. Badi Training has completely changed the way I approach fitness. Every workout has a purpose, and I've become stronger and more confident than I ever expected.",
  },
  {
    goal: "Fat Loss Client",
    quote:
      "The coaching was personalized, motivating, and easy to follow. I appreciated the attention to detail and the focus on building habits that actually last.",
  },
  {
    goal: "Mobility & Healthy Aging Client",
    quote:
      "I feel stronger, move better, and have much more confidence in everyday activities. Every session was tailored to my ability and goals.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="Testimonials"
      className="bg-zinc-950 py-20"
    >
      <FadeIn>
        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Client Testimonials
            </h2>

            <p className="mt-4 text-zinc-400">
              Helping clients build strength, confidence, and lasting habits is
              the most rewarding part of what I do.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.goal}
                className="rounded-2xl border border-zinc-700 bg-zinc-900 p-6 shadow-lg"
              >
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <p className="italic leading-7 text-zinc-300">
                  "{testimonial.quote}"
                </p>

                <div className="mt-6 border-t border-zinc-700 pt-4">
                  <p className="text-sm font-medium text-zinc-400">
                    {testimonial.goal}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </FadeIn>
    </section>
  );
}