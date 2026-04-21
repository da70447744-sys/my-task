import React from "react";

const features = [
  {
    title: "Brand Strategy",
    description:
      "Crafting distinctive brand narratives and impactful visual identities tailored to your values.",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" className="w-8 h-8 text-blue-600">
        <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Digital Design",
    description:
      "From pixel to prototype: web, mobile & UI/UX design that delights and engages users.",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" className="w-8 h-8 text-purple-500">
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    title: "Content Creation",
    description:
      "Captivating copy, stunning imagery, and motion assets for strong, consistent communication.",
    icon: (
      <svg fill="none" viewBox="0 0 24 24" className="w-8 h-8 text-amber-500">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
];

function App() {
  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      {/* Navbar */}
      <nav className="w-full flex justify-between items-center px-8 py-6 bg-white shadow-md">
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-blue-600">creo</span>
          <span className="ml-1 text-xl font-light tracking-wide text-gray-700">
            Creative Agency
          </span>
        </div>
        <div className="space-x-8 hidden md:flex">
          <a href="#services" className="text-gray-700 hover:text-blue-600 transition">Services</a>
          <a href="#work" className="text-gray-700 hover:text-blue-600 transition">Work</a>
          <a href="#about" className="text-gray-700 hover:text-blue-600 transition">About</a>
          <a href="#contact" className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition font-medium">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero */}
      <header className="flex-1 flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            We shape brands<br />that leave a lasting <span className="text-blue-600">impression.</span>
          </h1>
          <p className="text-gray-600 text-lg mb-8">
            We are a creative agency devoted to transforming your ideas into meaningful visual experiences. Let's build something extraordinary together.
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-blue-600 text-white font-semibold rounded shadow hover:bg-blue-700 transition"
          >
            Start a Project
          </a>
        </div>
        <div className="hidden md:block ml-16">
          <img
            src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80"
            alt="Creative team"
            className="rounded-2xl shadow-2xl w-[400px] h-[350px] object-cover"
          />
        </div>
      </header>

      {/* Services */}
      <section id="services" className="py-20 px-8 md:px-20 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
          What We Do
        </h2>
        <p className="text-center text-gray-600 max-w-lg mx-auto mb-12">
          Our multidisciplinary team seamlessly blends strategy, design, and technology to elevate your brand.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="rounded-xl p-8 bg-blue-50 hover:bg-blue-100 transition shadow group text-center flex flex-col items-center"
            >
              <div className="mb-4">{f.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section id="work" className="py-20 px-8 md:px-20 bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
          Our Work
        </h2>
        <p className="text-center text-gray-600 max-w-lg mx-auto mb-12">
          A snapshot of recent projects we've brought to life.
        </p>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              image:
                "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
              title: "Visual Branding",
            },
            {
              image:
                "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
              title: "Product Photography",
            },
            {
              image:
                "https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=400&q=80",
              title: "Web Design",
            },
          ].map((proj) => (
            <div
              key={proj.title}
              className="overflow-hidden rounded-xl bg-white shadow hover:shadow-lg transition"
            >
              <img
                src={proj.image}
                alt={proj.title}
                className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{proj.title}</h3>
                <a
                  href="#contact"
                  className="text-blue-600 hover:underline"
                >
                  Learn More &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-8 md:px-20 bg-white">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-14">
          <img
            src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80"
            alt="Our Team"
            className="w-56 h-56 rounded-full object-cover shadow-lg mb-8 md:mb-0"
          />
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Who We Are</h2>
            <p className="text-gray-600 mb-4">
              We are a collective of designers, strategists, and makers, passionate about storytelling and authenticity. By connecting creativity with business goals, we help brands grow and stand out in competitive markets.
            </p>
            <ul className="text-gray-700 space-y-1 list-disc list-inside">
              <li>10+ years of creative experience</li>
              <li>Multi-disciplinary, award-winning team</li>
              <li>Proven track record with startups & global brands</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-8 md:px-20 bg-blue-600">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-xl p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Let’s work together
          </h2>
          <form className="grid gap-6">
            <div>
              <label className="text-gray-700 font-medium mb-2 block" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                className="w-full border border-gray-300 rounded px-4 py-2 focus:border-blue-600 focus:outline-none"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-gray-700 font-medium mb-2 block" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                className="w-full border border-gray-300 rounded px-4 py-2 focus:border-blue-600 focus:outline-none"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="text-gray-700 font-medium mb-2 block" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                className="w-full border border-gray-300 rounded px-4 py-2 focus:border-blue-600 focus:outline-none"
                placeholder="Tell us about your project..."
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white font-semibold py-3 rounded hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 bg-white border-t border-gray-100 mt-auto">
        <p className="text-gray-500">&copy; {new Date().getFullYear()} creo Creative Agency. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;