import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <Navbar />

      <section className="flex h-screen items-center justify-center">
        <h1 className="text-6xl font-bold">
          J. Badi Training
        </h1>
      </section>
    </main>
  );
}