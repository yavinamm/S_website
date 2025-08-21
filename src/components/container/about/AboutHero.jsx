"use client";

import React from "react";
import Image from "next/image";
import { NavStar } from "../../../../public/icons/icons";
import { useTranslation } from "react-i18next";

const AboutHero = () => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language;

  return (
    <section className="aboutPage_hero">
      <div className="relative overflow-x-hidden bg-[#222222] h-[820px]">
        <div className="absolute top-0 left-0 w-full h-full py-72 max-md:py-56 overflow-hidden">
          <div className="container mx-auto px-6 lg:px-20 flex">
            <div className="w-[55%] max-md:w-full z-10 flex flex-col relative">
              <div
                className={
                  "absolute scale-[2] max-md:scale-100 -top-4 -left-12 max-md:left-10 max-md:-top-14 opacity-50 rotate-[25deg] group hover:scale-[2.2] transition-all hover:rotate-[5deg] duration-300"
                }
              >
                <NavStar />
                <div className="absolute top-0 left-0 scale-90 opacity-70 transition-all group-hover:-rotate-[-30deg] duration-500">
                  <NavStar />
                </div>
              </div>
              <h1 className="text-white text-[46px] max-md:text-center max-xl:text-4xl max-md:text-3xl relative font-extrabold uppercase -tracking-wider leading-normal">
                {t("about_hero_title")}{" "}
                <span className="text-[46px] max-xl:text-5xl max-md:text-4xl relative ml-2">
                  <span className="text-[#222222] relative z-10 monument-b -tracking-wide ">
                    <span className="relative z-[1]">
                      {t("about_hero_title1")}
                    </span>
                    <div
                      className={`absolute top-1/2 left-1/2 scale-[2.15] rotate-1 -translate-y-1/2 -translate-x-1/2 z-0 transition-all duration-500 pointer-events-none overflow-hidden ${
                        locale == "ru" ? "scale-y-[2.7]" : ""
                      }`}
                    >
                      <Image
                        src={"/images/Header/TextBG.svg"}
                        width={999}
                        height={999}
                        loading="lazy"
                        alt="About image"
                      />
                    </div>
                  </span>
                </span>
              </h1>
              <p className="text-white font-normal text-2xl max-md:text-center max-md:mx-auto w-[100%] max-xl:text-base max-xl:text-left mt-10">
                {t("about_page_description")}
              </p>
              <div
                className={
                  "absolute scale-[2] max-md:scale-150 -right-5 max-md:left-14 max-md:right-auto -bottom-20 max-md:-bottom-52 z-30 -rotate-[25deg] group transition-all hover:rotate-[2deg] duration-300 hover:scale-[2.3]"
                }
              >
                <NavStar />
                <div className="absolute top-0 left-0 scale-90 opacity-70 transition-all group-hover:-rotate-[30deg] duration-500">
                  <NavStar />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full overflow-hidden">
        <Image
          src={"/images/Header/Header.svg"}
          width={999}
          height={999}
          loading="lazy"
          alt="bottom"
          className="w-full h-32 object-cover object-bottom scale-110 -translate-y-3"
        />
      </div>
      <div className="absolute h-[1100px] max-md:h-[800px] max-md:top-1/3 overflow-hidden w-full right-0 top-0 pointer-events-none">
        <div className="relative h-full max-xl:translate-x-20 max-md:translate-x-52">
          <div className="absolute w-[700px] h-1/2 rotate-[20deg] translate-y-7 z-10 bg-gradient-to-b from-[#222222] to-[#00000000] right-0 translate-x-32"></div>
          <div className="w-80 translate-y-20 rotate-[20deg] translate-x-10 max-md:-translate-x-10 h-80 scale-110 max-lg:scale-75 absolute right-0 transition-all group">
            <div className="w-full h-full shadow-xl hidden md:flex group-hover:shadow-2xl rounded-[2.5rem] bg-[url(/images/3.webp)] bg-cover bg-center"></div>
          </div>
          <div className="w-80 translate-y-52 -translate-x-20 max-lg:-translate-x-5 h-80 scale-[1.15] max-lg:scale-90 absolute right-20 transition-all group">
            <div className="w-full h-full shadow-xl hidden sm:flex group-hover:shadow-2xl rounded-[2.5rem] bg-[url(/images/5.webp)] bg-cover bg-top"></div>
          </div>
          <div className="w-full sm:w-80 translate-y-[540px] max-lg:translate-y-[400px] left-[-45%] sm:h-80 right-auto rotate-0 sm:-rotate-[15deg] -translate-x-8 max-lg:translate-x-4 h-[13rem] max-sm:translate-y-[370px] mx-auto scale-[2] max-lg:scale-125 absolute sm:left-auto sm:right-20 transition-all group">
            <div className="w-full h-full shadow-xl group-hover:shadow-2xl rounded-none sm:rounded-[1.5rem] bg-[url(/images/2.webp)] bg-cover bg-center"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
