
"use client";

import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#faf8f5] text-[#29231f]">

      {/* HEADER */}
      <header className="border-b border-[#e8dfd5] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

     <a href="/" className="flex items-center">
  <img
    src="/logo.png"
    alt="Jalabia Store Logo"
    className="h-20 w-auto object-contain"
  />
</a>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#home" className="hover:text-[#a77b50]">الرئيسية</a>
            <a href="#collection" className="hover:text-[#a77b50]">الجلابيات</a>
            <a href="#about" className="hover:text-[#a77b50]">من نحن</a>
            <a href="#contact" className="hover:text-[#a77b50]">تواصل معنا</a>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl md:hidden"
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>

        {menuOpen && (
          <nav className="flex flex-col gap-4 border-t p-6 md:hidden">
            <a href="#home" onClick={() => setMenuOpen(false)}>الرئيسية</a>
            <a href="#collection" onClick={() => setMenuOpen(false)}>الجلابيات</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>من نحن</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>تواصل معنا</a>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="px-6 py-24 text-center md:py-32"
        dir="rtl"
      >
        <p className="mb-5 text-sm tracking-[0.3em] text-[#a77b50]">
          أناقة خليجية أصيلة
        </p>

        <h1 className="mb-6 text-5xl font-serif font-bold md:text-7xl">
          جلابية ستور
        </h1>

        <p className="mx-auto mb-9 max-w-xl text-lg leading-9 text-[#766b61]">
          اكتشفي أناقة الجلابيات الخليجية بتصاميم راقية
          وتفاصيل جميلة تناسب ذوقك في كل مناسبة.
        </p>

        <a
          href="#collection"
          className="inline-block bg-[#8c6545] px-9 py-4 text-white transition hover:bg-[#6e4d35]"
        >
          اكتشفي المجموعة
        </a>
      </section>

      {/* COLLECTION */}
      <section id="collection" className="mx-auto max-w-7xl px-6 py-16">

        <div className="mb-12 text-center" dir="rtl">
          <p className="mb-3 text-sm text-[#a77b50]">مجموعتنا</p>
          <h2 className="text-3xl font-serif font-bold md:text-4xl">
            الجلابيات الخليجية
          </h2>
          <p className="mt-4 text-[#766b61]">
            تصاميم مختارة بعناية لتناسب أناقتك.
          </p>
        </div>

        <div className="rounded-xl border border-dashed border-[#cbb9a7] bg-white p-10 text-center" dir="rtl">
          <p className="mb-3 text-4xl">✦</p>
          <h3 className="mb-3 text-xl font-bold">
            قريباً — مجموعتنا الجديدة
          </h3>
          <p className="text-[#766b61]">
            سنضيف صور الجلابيات الحقيقية وأسماء المنتجات وأسعارها هنا.
          </p>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-[#eee7df] px-6 py-20 text-center" dir="rtl">
        <h2 className="mb-5 text-3xl font-serif font-bold">
          مرحباً بك في جلابية ستور
        </h2>
        <p className="mx-auto max-w-2xl leading-9 text-[#766b61]">
          وجهتك لاكتشاف الجلابيات الخليجية الأنيقة.
          نهدف إلى تقديم تصاميم تجمع بين الأصالة والجمال.
        </p>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-[#29231f] px-6 py-12 text-center text-white" dir="rtl">
        <h2 className="mb-3 text-2xl font-serif font-bold">
          JALABIA STORE
        </h2>
        <p className="mb-5 text-sm text-[#d4c4b4]">
          أناقة خليجية تليق بك
        </p>
        <p className="text-xs text-[#b9a99a]">
          التوصيل إلى أبوظبي — الإمارات العربية المتحدة
        </p>
        <p className="mt-8 text-xs text-[#b9a99a]">
          © {new Date().getFullYear()} Jalabia Store. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
