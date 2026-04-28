import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-amber-50 flex flex-col">

      {/* Hero */}
      <div
        className="relative w-full h-[500px] shadow-lg"
        style={{ background: "linear-gradient(to right, #5a3000, #c88a00, #e8a800, #c88a00, #5a3000)" }}
      >
        <Image
          src="/dims_logo.png"
          alt="DIMS logo"
          fill
          priority
          className="object-contain"
        />
      </div>

      {/* Content below hero */}
      <div className="flex flex-col items-center gap-6 px-6 py-10 text-center">

        {/* Tagline */}
        <h1 className="text-2xl sm:text-3xl font-bold text-orange-900 leading-snug">
          Got a business idea? Let&apos;s test it.
        </h1>

        {/* Email CTA */}
        <a
          href="mailto:hello@thedimsshow.com"
          className="flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-white shadow-md hover:shadow-lg hover:brightness-110 transition-all duration-200"
          style={{ background: "linear-gradient(to right, #c88a00, #e8a800)" }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          hello@thedimsshow.com
        </a>

        {/* Social links */}
        <div className="flex items-center gap-6">
          <a
            href="https://youtube.com/@thedimsshow"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 text-amber-800 hover:text-amber-600 transition-colors duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            <span className="text-sm font-medium">@thedimsshow</span>
          </a>

          <div className="w-px h-10 bg-amber-200" />

          <a
            href="https://instagram.com/thedimsshow"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 text-amber-800 hover:text-amber-600 transition-colors duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span className="text-sm font-medium">@thedimsshow</span>
          </a>
        </div>
      </div>
    </main>
  );
}
