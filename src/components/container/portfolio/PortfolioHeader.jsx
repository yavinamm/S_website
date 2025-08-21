"use client";

import React from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";

const PortfolioHeader = () => {
  const { i18n } = useTranslation();
  const locale = i18n.language;

  return (
    <section className="bg-[#222222] portfolio_hero">
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-x-10 pt-[calc(104px+60px)] md:pt-[calc(192px+60px)] pb-[120px] px-6 lg:px-20 gap-y-20">
        <div className="w-[100%] lg:w-[50%] flex justify-center">
          <div className="flex flex-col items-center justify-center lg:items-start relative w-[90%] scale-105 max-md:w-full">
            {locale === "uz" ? (
              <h1 className="relative mx-auto text-4xl font-extrabold text-center lg:text-start uppercase leading-normal tracking-wide text-white max-xl:text-2xl max-md:text-center max-md:text-xl">
                bIZNING HAR BIR LOYIHALARIMIZ BIZ UCHUN YANGI{" "}
                <span className="text-5xl -tracking-wide text-[#222222] max-xl:text-3xl max-md:text-center max-md:text-2xl monument-l bg-primary px-2 rounded-tl-lg rounded-br-lg rounded-tr-2xl rounded-bl-2xl">
                  MAQSAD
                </span>
              </h1>
            ) : locale === "ru" ? (
              <h1 className="relative mx-auto text-4xl font-extrabold text-center lg:text-start uppercase leading-normal tracking-wide text-white max-xl:text-2xl max-md:text-center max-md:text-xl">
                КАЖДЫЙ НАШ ПРОЕКТ – ЭТО НОВАЯ{" "}
                <span className="text-5xl -tracking-wide text-[#222222] max-xl:text-3xl max-md:text-center max-md:text-2xl monument-l bg-primary px-2 rounded-tl-lg rounded-br-lg rounded-tr-2xl rounded-bl-2xl">
                  ЦЕЛЬ
                </span>{" "}
                ДЛЯ НАС
              </h1>
            ) : (
              <h1 className="relative mx-auto text-4xl font-extrabold text-center lg:text-start uppercase leading-normal tracking-wide text-white max-xl:text-2xl max-md:text-center max-md:text-xl">
                EACH OF OUR PROJECTS IS A NEW{" "}
                <span className="text-5xl -tracking-wide text-[#222222] max-xl:text-3xl max-md:text-center max-md:text-2xl monument-l bg-primary px-2 rounded-tl-lg rounded-br-lg rounded-tr-2xl rounded-bl-2xl">
                  GOAL
                </span>{" "}
                FOR US
              </h1>
            )}
          </div>
        </div>
        <div>
          <Image
            src={"/images/2.webp"}
            className="portfolio_hero_image"
            width={625}
            height={625}
            loading="lazy"
            alt="Portfolio hero image"
          />
        </div>
      </div>
    </section>
  );
};

export default PortfolioHeader;
