import React from 'react';
import Image from 'next/image';

const base = "min-h-screen bg-gradient-to-b from-pink-50 via-pink-100 to-pink-50 text-gray-800 font-sans";
const header = "max-w-5xl mx-auto p-6 flex items-center justify-between";
const avatar = "w-56 h-56 bg-pink-50 rounded-2xl flex items-center justify-center shadow-lg border border-pink-100 overflow-hidden";
const navLink = "px-3 py-1 rounded-md hover:bg-pink-200";
const wrap = "max-w-5xl mx-auto px-6 py-12";
const wrapWide = "max-w-6xl mx-auto px-6 py-12";
const cta = "inline-block px-5 py-3 rounded-full bg-pink-400 text-white font-semibold shadow transform hover:-translate-y-1 transition animate-bounce";
const card = "rounded-xl p-5 bg-pink-50 border border-pink-200 shadow-sm";
const cardAlt = "rounded-xl p-5 bg-gradient-to-br from-pink-50 to-pink-75 border border-pink-200 shadow-sm";
const tagClass = "px-3 py-1 rounded-full bg-pink-50 border border-pink-200 text-pink-700 text-sm";

export default function Page() {
  return (
    <main className={base}>
      <header className={header}>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-pink-200 flex items-center justify-center text-2xl shadow-sm">🌸</div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Dapcop's Portfolio</h1>
            <p className="text-sm text-pink-600">UI/UX Designer ✨</p>
          </div>
        </div>

        <nav className="hidden md:flex gap-4">
          <a href="#projects" className={navLink}>Projects</a>
          <a href="#about" className={navLink}>About</a>
          <a href="#contact" className={navLink}>Contact</a>
        </nav>

        <button className="md:hidden px-3 py-1 bg-pink-200 rounded-md">Menu</button>
      </header>

      <section className={`${wrap} flex flex-col md:flex-row items-center gap-8`}>
        <div className="flex-1">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">Hey there,  I'm Davina Posh 💕</h2>
          <p className="text-lg text-gray-700 mb-6">This is my official Portofolio website. I'm a computer science student at University of Tarumanagara. I'm an enthusiastic and proactive undergraduate student seeking a summer internship as a UI/UX Designer.</p>

          <div className="flex gap-3">
            <a href="#projects" className={cta}>See my cutesy work 🍩</a>
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="inline-block px-4 py-3 rounded-full border border-pink-300 text-pink-700 font-medium">GitHub</a>
          </div>
        </div>

        <div className={avatar}>
          <Image src="/jaehyun.jpg" alt="Davina avatar" width={180}height={180}priority />
        </div>
      </section>

      <section id="projects" className={wrapWide}>
        <h3 className="text-2xl font-bold mb-6">Featured Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <article className="rounded-xl p-5 bg-gradient-to-br from-pink-50 to-pink-100 border border-pink-200 shadow-sm">
            <h4 className="font-semibold text-lg">⏱️ Stopwatch & Countdown</h4>
            <p className="text-sm text-gray-600 my-3">Create interactive projects with HTML/CSS/JS, learn state handling and simple accessibility.</p>
            <div className="flex items-center justify-between mt-4">
              <div className="text-xs text-pink-600">HTML • CSS • JS</div>
              <a className="text-sm font-medium" href="#">Demo →</a>
            </div>
          </article>

          <article className={card}>
            <h4 className="font-semibold text-lg">🍰 Cutezy UI</h4>
            <p className="text-sm text-gray-600 my-3">Mock e‑commerce frontend with pastry vibes — animated cards and cute badges.</p>
            <div className="flex items-center justify-between mt-4">
              <div className="text-xs text-pink-600">React • Tailwind</div>
              <a className="text-sm font-medium" href="#">Demo →</a>
            </div>
          </article>

          <article className={cardAlt}>
            <h4 className="font-semibold text-lg">🎨 Color Palettes</h4>
            <p className="text-sm text-gray-600 my-3">A tiny tool to generate soft palettes. Includes export to JSON and copy-to-clipboard.</p>
            <div className="flex items-center justify-between mt-4">
              <div className="text-xs text-pink-600">Next.js • CSS</div>
              <a className="text-sm font-medium" href="#">Source →</a>
            </div>
          </article>

        </div>
      </section>

      <section id="about" className={wrap}>
        <h3 className="text-2xl font-bold mb-4">About me</h3>
        <p className="text-gray-700 mb-4">I'm a UI Designer and Front End Developer from Jakarta, Indonesia. I enjoy taking complex problems and turning them into simple and beautiful interface designs. I also love the logic and structure of coding and always strive to write elegant and efficient code, whether it be HTML, CSS or jQuery. When I'm not coding or pushing pixels, you'll find me in my beloved room. I love soft colors, tiny animations, and UX that makes people smile. I'm learning backend stuff but my heart lives in pretty interfaces 💕</p>
        <div className="flex gap-4 flex-wrap">
          <Tag>Design</Tag>
          <Tag>Frontend</Tag>
          <Tag>Next.js</Tag>
          <Tag>UI/UX</Tag>
        </div>
      </section>

      <section id="contact" className={wrap}>
        <h3 className="text-2xl font-bold mb-6">Contact</h3>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input placeholder="Your name" className="p-3 rounded-md border border-pink-200 bg-pink-50" />
          <input placeholder="Your email" className="p-3 rounded-md border border-pink-200 bg-pink-50" />
          <textarea placeholder="Message" className="p-3 rounded-md border border-pink-200 bg-pink-50 md:col-span-2" rows={5} />
          <button type="button" className="md:col-span-2 px-5 py-3 rounded-full bg-pink-400 text-white shadow">Send message ✉️</button>
        </form>

        <p className="text-sm text-gray-600 mt-4">Or ping me on <a href="#" className="text-pink-600 underline">Instagram</a> — I respond with memes and love haha.</p>
      </section>

      <footer className="border-t border-pink-100 mt-12 py-6">
        <div className="max-w-5xl mx-auto px-6 text-center text-sm text-gray-600">© {new Date().getFullYear()} Davina — Portfolio.</div>
      </footer>
    </main>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className={tagClass}>{children}</span>
  );
}
