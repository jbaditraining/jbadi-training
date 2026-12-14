"use client";

import FadeIn from "./FadeIn";
import {
  Dumbbell,
  Flame,
  Footprints,
  PersonStanding,
  MessageCircle,
  ClipboardCheck,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Strength & Muscle Hypertrophy",
    description: "Build strength and muscle with personalized programming.",
    icon: Dumbbell,
  },
  {
    title: "Fat Loss",
    description: "Lose body fat through sustainable training and nutrition.",
    icon: Flame,
  },
  {
    title: "Mobility",
    description: "Improve movement, flexibility, and joint health.",
    icon: Footprints,
  },
  {
    title: "Active Aging",
    description: "Stay strong, mobile, and independent as you age.",
    icon: PersonStanding,
  },
];

const steps = [
  { title: "Consultation", icon: MessageCircle },
  { title: "Assessment", icon: ClipboardCheck },
  { title: "Plan and Execute", icon: Dumbbell },
  { title: "Results", icon: TrendingUp },
];

export default function Training() {
  return (
    <section id="training" className="bg-zinc-900 py-16">
      <FadeIn>
        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          {/* Heading */}
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-400">
              Training Services
            </p>

            <h2 className="text-3xl font-bold text-white md:text-4xl">
              What We Offer
            </h2>

            <p className="mt-4 text-zinc-300">
              Evidence-based training designed around your goals, experience,
              and lifestyle.
            </p>
          </div>

          {/* Services */}
          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="rounded-2xl border border-zinc-700 bg-zinc-950 p-5 transition hover:border-white hover:shadow-lg"
                >
                  <Icon
                    size={28}
                    className="mb-3 text-white"
                  />

                  <h3 className="mb-2 text-lg font-semibold text-white">
                    {service.title}
                  </h3>

                  <p className="text-sm text-zinc-400">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Process */}
          <div className="mt-12 border-t border-zinc-800 pt-8">

            <h3 className="mb-8 text-center text-xl font-semibold text-white">
              What to Expect
            </h3>

            <div className="grid gap-6 md:grid-cols-4">
              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.title}
                    className="relative text-center"
                  >
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800">
                      <Icon size={20} className="text-white" />
                    </div>

                    <p className="text-sm font-medium text-zinc-300">
                      {step.title}
                    </p>

                    {index < steps.length - 1 && (
                      <ArrowRight
                        size={18}
                        className="absolute -right-3 top-5 hidden text-zinc-600 lg:block"
                      />
                    )}
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </FadeIn>
    </section>
  );
}