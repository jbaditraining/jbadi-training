export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      <nav className="sticky top-0 z-50 flex items-center justify-between border-b bg-white px-8 py-5">
        <h2 className="text-xl font-bold text-blue-600">
          J. Badi Training
        </h2>

        <div className="flex gap-6 text-gray-600">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

  <section
  id="home"
  className="grid min-h-[80vh] items-center gap-10 px-8 md:grid-cols-2">

  <div>
    <h1 className="text-5xl font-bold tracking-tight">
      Transform Your Body.
      <br />
      Build Your Confidence.
    </h1>

    <p className="mt-6 text-xl text-gray-600">
      Personalized fitness coaching designed to help you get stronger,
      healthier, and reach your goals.
    </p>

    <a
  href="mailto:jbaditraining@gmail.com"
  className="mt-8 inline-block rounded-full bg-blue-600 px-8 py-3 text-white hover:bg-blue-700"
>
  Book a Free Consultation
</a>
  </div>


  <div className="flex h-96 items-center justify-center rounded-2xl bg-gray-200">
    <p className="text-gray-500">
      Trainer Image Placeholder
    </p>
  </div>

</section>
<section className="bg-gray-100 px-8 py-20 text-center">
  <h2 className="text-3xl font-bold">
    About J. Badi Training
    <section id="about" className="px-8 py-20">
  <div className="mx-auto max-w-5xl grid gap-10 md:grid-cols-2 items-center">

    <div className="h-96 overflow-hidden rounded-2xl bg-gray-200">
  <img
  src="/images/professional%20photo.jpg"
  alt="JBadi Training coach"
  className="h-full w-full object-cover object-[center_40%]"
/>
</div>

    <div>
      <h2 className="text-3xl font-bold">
        Meet Your Trainer
      </h2>

      <p className="mt-5 text-gray-600">
        I'm dedicated to helping clients become stronger, healthier, and
        more confident through personalized fitness coaching.
      </p>

      <p className="mt-4 text-gray-600">
        Whether your goal is building muscle, losing weight, improving
        athletic performance, or creating better habits, JBadi Training
        provides a plan built around you.
      </p>

      <div className="mt-6">
        <h3 className="font-bold">
          Certifications
        </h3>

        <ul className="mt-3 list-disc pl-5 text-gray-600">
          <li>Certified Personal Trainer</li>
          <li>Strength & Conditioning Specialist</li>
          <li>Nutrition Coaching</li>
        </ul>
      </div>
    </div>

  </div>
</section>
  </h2>

  <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
    I help clients build strength, improve fitness, and create lasting
    healthy habits through personalized training programs designed around
    their goals.
  </p>
</section>
<section className="bg-blue-50 px-8 py-20 text-center">

  <h2 className="text-3xl font-bold">
    Why Train With JBadi?
  </h2>

  <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
    Every person has different goals, challenges, and starting points.
    JBadi Training focuses on creating a personalized approach that helps
    you build strength, confidence, and sustainable habits.
  </p>

  <div className="mt-10 grid gap-6 md:grid-cols-3">

    <div className="rounded-xl bg-white p-6 shadow">
      <h3 className="text-xl font-bold">
        Personalized Plans
      </h3>
      <p className="mt-3 text-gray-600">
        Workouts designed around your goals, fitness level, and lifestyle.
      </p>
    </div>

    <div className="rounded-xl bg-white p-6 shadow">
      <h3 className="text-xl font-bold">
        Expert Guidance
      </h3>
      <p className="mt-3 text-gray-600">
        Learn proper technique, training strategies, and how to progress safely.
      </p>
    </div>

    <div className="rounded-xl bg-white p-6 shadow">
      <h3 className="text-xl font-bold">
        Real Results
      </h3>
      <p className="mt-3 text-gray-600">
        Build habits that create lasting changes inside and outside the gym.
      </p>
    </div>

  </div>

</section>
<section id="services" className="px-8 py-20 text-center">
  <h2 className="text-3xl font-bold">
    Training Services
  </h2>

  <div className="mt-10 grid gap-6 md:grid-cols-3">

    <div className="rounded-xl border p-6">
      <h3 className="text-xl font-bold">
        Personal Training
      </h3>
      <p className="mt-3 text-gray-600">
        One-on-one coaching designed around your goals, fitness level, and lifestyle.
      </p>
    </div>

    <div className="rounded-xl border p-6">
      <h3 className="text-xl font-bold">
        Online Coaching
      </h3>
      <p className="mt-3 text-gray-600">
        Customized workouts and guidance you can follow anywhere.
      </p>
    </div>

    <div className="rounded-xl border p-6">
      <h3 className="text-xl font-bold">
        Strength & Conditioning
      </h3>
      <p className="mt-3 text-gray-600">
        Build strength, improve performance, and move better.
      </p>
    </div>

  </div>
</section>
<section id="contact" className="bg-gray-100 px-8 py-20 text-center">

  <h2 className="text-3xl font-bold">
    Ready to Start Your Fitness Journey?
  </h2>

  <p className="mx-auto mt-4 max-w-xl text-gray-600">
    Take the first step toward becoming stronger, healthier, and more confident.
    Reach out today and let's create a plan built around your goals.
  </p>

  <div className="mt-8 flex flex-col items-center justify-center gap-4 md:flex-row">

    <a
      href="mailto:jbaditraining@gmail.com"
      className="rounded-full bg-blue-600 px-8 py-3 text-white hover:bg-blue-700"
    >
      Email Me
    </a>

    <a
      href="#"
      className="rounded-full border border-gray-300 px-8 py-3 hover:bg-white"
    >
      Call Me
    </a>

  </div>

  <div className="mt-8 text-gray-600">
    <p>Email: jbaditraining@gmail.com</p>
    <p>Phone: Coming Soon</p>
    <p>Instagram: Coming Soon</p>
  </div>

</section>
<footer className="border-t px-8 py-10 text-center">

 <h2 className="text-xl font-bold text-blue-600">
  JBadi Training
</h2>

  <p className="mt-3 text-gray-600">
    Helping you become stronger, healthier, and more confident.
  </p>

  <div className="mt-5 text-gray-600">
    <p>Email: jbaditraining@gmail.com</p>
    <p>Phone: (555) 555-5555</p>
  </div>

  <p className="mt-8 text-sm text-gray-500">
    © 2026 JBadi Training. All rights reserved.
  </p>

</footer>
    </main>
  );
}