import { useState } from "react";

const categories = [
  {
    name: "Rings",
    detail: "Sculpted by hand",
    image: "/images/category-rings.png",
  },
  {
    name: "Necklaces",
    detail: "Quietly luminous",
    image: "/images/category-necklaces.png",
  },
  {
    name: "Earrings",
    detail: "Modern heirlooms",
    image: "/images/category-earrings.png",
  },
];

const navItems = ["New Arrivals", "Jewelry", "Collections", "Our World"];

function Arrow({ light = false }: { light?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 18 18"
    >
      <path
        d="M2 9h13M10.5 4.5 15 9l-4.5 4.5"
        stroke={light ? "#FDFCFA" : "currentColor"}
        strokeLinecap="square"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path d="M5 8h14l-1 12H6L5 8Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="overflow-hidden bg-[#FDFCFA] text-[#23241E]">
      <section className="hero relative min-h-[760px] h-screen text-[#FDFCFA]">
        <img
          alt="Sculptural gold ring resting on black silk"
          className="absolute inset-0 h-full w-full object-cover object-center"
          src="/images/lasma-hero.png"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,8,.48)_0%,rgba(10,10,8,.04)_35%,rgba(10,10,8,.15)_72%,rgba(10,10,8,.5)_100%)]" />

        <header className="relative z-20 grid grid-cols-[1fr_auto_1fr] items-center border-b border-white/20 px-8 py-6 lg:px-12">
          <button
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            className="menu-button flex w-fit items-center gap-3"
            onClick={() => setMenuOpen((value) => !value)}
            type="button"
          >
            <span className="relative h-2.5 w-5">
              <span
                className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-transform ${menuOpen ? "-translate-y-[4px] -rotate-45" : ""}`}
              />
            </span>
            <span className="hidden sm:inline">{menuOpen ? "Close" : "Menu"}</span>
          </button>

          <a className="wordmark text-[30px] leading-none sm:text-[36px]" href="#">
            LĀSMA
          </a>

          <div className="ml-auto flex items-center gap-6">
            <button className="nav-label hidden transition-opacity hover:opacity-65 sm:block">
              Search
            </button>
            <button aria-label="Shopping bag" className="relative h-6 w-6">
              <BagIcon />
              <span className="absolute -right-2.5 -top-1 text-[9px]">0</span>
            </button>
          </div>
        </header>

        <div
          className={`absolute left-0 right-0 top-[81px] z-10 overflow-hidden bg-[#23241E]/95 backdrop-blur-md transition-all duration-500 ${menuOpen ? "max-h-80 border-b border-white/15 opacity-100" : "pointer-events-none max-h-0 opacity-0"}`}
        >
          <nav className="grid gap-5 px-8 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:px-12">
            {navItems.map((item, index) => (
              <a
                className="nav-label group flex items-center justify-between border-b border-white/20 pb-3"
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                key={item}
                onClick={() => setMenuOpen(false)}
              >
                <span>
                  <span className="mr-3 text-[9px] text-white/45">0{index + 1}</span>
                  {item}
                </span>
                <Arrow light />
              </a>
            ))}
          </nav>
        </div>

        <div className="relative z-[1] flex h-[calc(100%-82px)] flex-col items-center justify-center px-6 pb-24 text-center">
          <p className="nav-label mb-8 text-white/75">The new collection · No. 04</p>
          <h1 className="display-title max-w-5xl text-[clamp(54px,7.8vw,118px)] leading-[0.88]">
            Forms of
            <br />
            <em>light</em>
          </h1>
          <a
            className="nav-label mt-12 inline-flex items-center gap-4 border-b border-white/60 pb-2 transition-all hover:gap-7 hover:border-white"
            href="#collections"
          >
            Discover the collection <Arrow light />
          </a>
        </div>

        <div className="nav-label absolute bottom-8 left-8 z-[2] hidden text-white/65 lg:block">
          Riga · Latvia
        </div>
        <div className="nav-label absolute bottom-8 right-8 z-[2] hidden text-white/65 lg:block">
          Scroll to explore
        </div>
      </section>

      <section className="px-5 py-24 lg:px-12 lg:py-36" id="jewelry">
        <div className="mb-14 flex items-end justify-between">
          <div>
            <p className="eyebrow mb-5">Explore</p>
            <h2 className="editorial-title text-5xl sm:text-6xl">By category</h2>
          </div>
          <p className="body-copy hidden max-w-[290px] text-right lg:block">
            Sculptural essentials, made slowly and designed to become part of
            your everyday ritual.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {categories.map((category) => (
            <a className="category-card group block" href="#" key={category.name}>
              <div className="relative aspect-square overflow-hidden bg-[#E8E7E0]">
                <img
                  alt={`Fine jewelry ${category.name.toLowerCase()}`}
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.025]"
                  src={category.image}
                />
              </div>
              <div className="flex items-start justify-between border-b border-[#23241E]/30 py-5">
                <div>
                  <h3 className="editorial-title text-[28px]">{category.name}</h3>
                  <p className="body-copy mt-1 text-[10px] text-[#23241E]/60">
                    {category.detail}
                  </p>
                </div>
                <span className="mt-2 transition-transform group-hover:translate-x-1">
                  <Arrow />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section
        className="relative min-h-[760px] bg-[#B7A790] text-[#FDFCFA]"
        id="collections"
      >
        <img
          alt="Delicate gold necklace worn against sage linen"
          className="absolute inset-0 h-full w-full object-cover"
          src="/images/collection-necklace.png"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(49,39,27,.55),rgba(49,39,27,.06)_65%,rgba(49,39,27,.12))]" />
        <div className="relative flex min-h-[760px] items-end px-6 py-20 lg:px-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow mb-7 text-white/80">Chapter IV · Soft geometry</p>
            <h2 className="display-title text-[clamp(56px,7vw,106px)] leading-[0.88]">
              Close to
              <br />
              <em>the skin</em>
            </h2>
            <p className="body-copy mt-8 max-w-md text-white/80">
              A study in warmth, tactility and the understated beauty of forms
              shaped by hand.
            </p>
            <a className="solid-button mt-10" href="#">
              Shop the collection <Arrow light />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#D8DFD5] px-6 py-24 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[1fr_1.2fr_1fr]">
          <div>
            <h2 className="editorial-title text-5xl leading-[.95] lg:text-6xl">
              Find your
              <br />
              <em>perfect fit</em>
            </h2>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[360px] rounded-full border border-[#6D6B38]/35">
            <div className="absolute inset-[15%] rounded-full border border-[#6D6B38]/60" />
            <div className="absolute inset-[31%] grid place-items-center rounded-full bg-[#C1C0A5]">
              <span className="wordmark text-3xl text-[#6D6B38]">L</span>
            </div>
            <span className="nav-label absolute left-1/2 top-3 -translate-x-1/2 text-[9px] text-[#6D6B38]">
              16.5 MM
            </span>
          </div>
          <div className="lg:pl-10">
            <p className="body-copy max-w-sm">
              Every hand is different. Use our considered guide to measure at
              home, or speak with us for personal sizing advice.
            </p>
            <a
              className="nav-label mt-8 inline-flex items-center gap-4 border-b border-[#23241E]/50 pb-2 transition-all hover:gap-7"
              href="#"
            >
              View the sizing guide <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="manifesto relative min-h-[680px] overflow-hidden bg-[#C1C0A5]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-multiply"
          style={{ backgroundImage: "url('/images/manifesto-craft.png')" }}
        />
        <div className="grain absolute inset-0" />
        <div className="relative mx-auto flex min-h-[680px] max-w-6xl flex-col items-center justify-center px-6 py-24 text-center text-[#FDFCFA]">
          <p className="eyebrow mb-10">The Lāsma philosophy</p>
          <blockquote className="display-title text-[clamp(46px,6vw,88px)] leading-[1.02]">
            “Jewelry should feel
            <br className="hidden sm:block" /> discovered, not declared.
            <br />
            <em>Made to live with you.”</em>
          </blockquote>
          <a
            className="nav-label mt-12 inline-flex items-center gap-4 border-b border-white/60 pb-2 transition-all hover:gap-7"
            href="#"
          >
            Our story <Arrow light />
          </a>
        </div>
      </section>

      <footer className="bg-[#D8DFD5] px-6 pb-8 pt-20 lg:px-12 lg:pt-28">
        <div className="grid gap-14 border-b border-[#23241E]/25 pb-16 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="eyebrow mb-6">Private letters</p>
            <h2 className="editorial-title max-w-xl text-4xl leading-tight">
              Notes on craft, new forms,
              <br /> and quiet beauty.
            </h2>
            <form className="mt-10 flex max-w-lg border-b border-[#23241E]" onSubmit={(e) => e.preventDefault()}>
              <label className="sr-only" htmlFor="email">
                Email address
              </label>
              <input
                className="body-copy w-full bg-transparent py-4 outline-none placeholder:text-[#23241E]/55"
                id="email"
                placeholder="Your email address"
                type="email"
              />
              <button aria-label="Subscribe" type="submit">
                <Arrow />
              </button>
            </form>
          </div>
          <div>
            <p className="eyebrow mb-6">Information</p>
            <nav className="body-copy flex flex-col items-start gap-3">
              {["Contact", "Care guide", "Delivery & returns", "Sizing", "Journal"].map(
                (item) => (
                  <a className="hover:opacity-55" href="#" key={item}>
                    {item}
                  </a>
                ),
              )}
            </nav>
          </div>
          <div>
            <p className="eyebrow mb-6">Visit</p>
            <address className="body-copy not-italic leading-7">
              Ģertrūdes iela 24
              <br />
              Riga, Latvia
              <br />
              <br />
              Mon—Fri, 11—18
            </address>
          </div>
        </div>

        <div className="py-10 text-center lg:py-14">
          <div className="wordmark text-[clamp(38px,7.5vw,115px)] leading-[.78] tracking-[.12em]">
            LĀSMA
          </div>
        </div>
        <div className="nav-label flex flex-col justify-between gap-4 border-t border-[#23241E]/25 pt-6 text-[9px] text-[#23241E]/65 sm:flex-row">
          <span>© 2025 Lāsma Fine Jewelry</span>
          <span>Made slowly in Riga</span>
          <div className="flex gap-6">
            <a href="#">Instagram</a>
            <a href="#">Pinterest</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
