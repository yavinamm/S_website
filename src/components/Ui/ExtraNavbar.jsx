"use client";

import React, { Suspense } from "react";
import { BlackStar } from "../../../public/icons/icons";
import { usePathname } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";

function ExtraNavbar() {
  const { i18n } = useTranslation();
  const locale = i18n.language;

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const handleLanguageChange = (newLocale) => {
    if (locale === newLocale) return;

    const cleanPathname = pathname.replace(/^\/(uz|ru|en)/, "");
    const queryString = searchParams.toString()
      ? `?${searchParams.toString()}`
      : "";

    const days = 30;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = date.toUTCString();
    document.cookie = `NEXT_LOCALE=${newLocale};expires=${expires};path=/`;

    router.push(`/${newLocale}${cleanPathname}${queryString}`);
    router.refresh();
  };

  return (
    <div className={`extraNavbar z-[45] absolute top-[2px] left-0 w-full rounded-full bg-primary py-2 overflow-hidden max-lg:hidden`}>
      <div className="flex justify-between container mx-auto px-6 xl:px-20">
        <div className={`flex gap-4 justify-center items-center`}>
          <a href={"tel:+998951810330"} className="relative z-[0] text-2xl max-xl:text-lg transition-all font-normal text-[#222222] duration-300 px-1 hover:font-bold hover:scale-[105%]">
            <h1 className="font-normal">+998 95 181 03 30</h1>
          </a>

          <div className="relative group">
            <BlackStar className={"h-7 group-hover:scale-150 transition-all duration-300 group-hover:rotate-12"} />
            <BlackStar className={"absolute top-0 group-hover:scale-125 group-hover:-rotate-12 left-0 h-7 hover:scale-125 transition-all duration-300 opacity-50"} />
          </div>

          <a href={"mailto:saidoffgroup@gmail.com"} className="relative z-[0] text-xl max-xl:text-sm transition-all font-light duration-300 px-1 hover:font-bold hover:scale-[105%]">
            <h1 className="font-normal">saidoffgroup@gmail.com</h1>
          </a>
        </div>

        <div className={`flex gap-0 relative`}>
          <div className={`absolute w-10 h-full rounded-2xl bg-black pointer-events-none left-0 top-0 transition-all ${locale === "uz" ? "translate-x-[6px] max-xl:translate-x-[2px]" : locale === "ru" ? "translate-x-[58px] max-xl:translate-x-[48px]" : "translate-x-[110px] max-xl:translate-x-[92px]"}`}></div>

          {/* O'zbekcha */}
          <button onClick={() => handleLanguageChange("uz")} className={`relative text-xl max-xl:text-base px-2 py-2 transition-all ${locale === "uz" ? "text-white monument-b" : "monument-l"}`}>
            Uz
          </button>

          {/* Русский */}
          <button onClick={() => handleLanguageChange("ru")} className={`relative text-xl max-xl:text-base px-2 py-2 transition-all ${locale === "ru" ? "text-white monument-b" : "monument-l"}`}>
            Ru
          </button>

          {/* English */}
          <button onClick={() => handleLanguageChange("en")} className={`relative text-xl max-xl:text-base px-2 py-2 transition-all ${locale === "en" ? "text-white monument-b" : "monument-l"}`}>
            En
          </button>
        </div>
      </div>
    </div>
  );
}

const SuspenseExtraNavbar = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <ExtraNavbar />
  </Suspense>
);

export default SuspenseExtraNavbar;
