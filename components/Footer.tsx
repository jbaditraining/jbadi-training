import Link from "next/link";
import { Mail } from "lucide-react";
import InstagramIcon from "./InstagramIcon";

const links = [
  { name: "About", href: "#about" },
  { name: "Training Services", href: "#training" },
  { name: "Client Testimonials", href: "#Testimonials" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 text-center md:flex-row md:justify-between md:text-left lg:px-10">
        <div>
          <p className="font-semibold text-white">J. Badi Training</p>
          <p className="mt-1 text-sm text-zinc-400">
            Evidence-based personal training.
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm text-zinc-400 transition-colors duration-300 hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href="mailto:jbaditraining@gmail.com"
            aria-label="Email J. Badi Training"
            className="text-zinc-400 transition-colors duration-300 hover:text-white"
          >
            <Mail size={20} />
          </a>
          <a
            href="https://instagram.com/jbaditraining"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="J. Badi Training on Instagram"
            className="text-zinc-400 transition-colors duration-300 hover:text-white"
          >
            <InstagramIcon size={20} />
          </a>
        </div>
      </div>

      <p className="mt-10 text-center text-xs text-zinc-500">
        &copy; {new Date().getFullYear()} J. Badi Training. All rights reserved.
      </p>
    </footer>
  );
}
