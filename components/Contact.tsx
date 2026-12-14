import FadeIn from "./FadeIn";
import { Mail } from "lucide-react";
import InstagramIcon from "./InstagramIcon";

export default function Contact() {
  return (
    <section id="contact" className="bg-zinc-900 py-24">
      <FadeIn>
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-zinc-400">
            Contact
          </p>

          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Let&apos;s Build Your Program.
          </h2>

          <p className="mx-auto mb-10 max-w-xl text-zinc-300">
            Ready to get started? Reach out to schedule a consultation and
            we&apos;ll put together a plan built around your goals.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:jbaditraining@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-black transition duration-300 hover:scale-105 hover:bg-zinc-200"
            >
              <Mail size={18} />
              jbaditraining@gmail.com
            </a>

            <a
              href="https://instagram.com/jbaditraining"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-600 px-8 py-4 font-semibold text-white transition duration-300 hover:border-white"
            >
              <InstagramIcon size={18} />
              @jbaditraining
            </a>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
