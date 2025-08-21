"use client";

import Tag from "@/srccomponents/Ui/Tag";
import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { GetData } from "@/srcservice";
import { useTranslation } from "react-i18next";
import Image from "next/image";

const Partners = () => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language;
  const [partners, setPartners] = useState();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setPartners(await GetData("partners"));
  };

  return (
    <section className="HomePagePartners">
      <Tag
        text={t("partners_section_tag")}
        className={`-translate-y-1 ${
          locale == "ru"
            ? "-translate-x-[90px] max-lg:-translate-x-[75px]"
            : locale == "uz"
            ? "-translate-x-[120px] max-lg:-translate-x-[101px] max-md:-translate-x-[94px]"
            : "-translate-x-[63px] max-lg:-translate-x-[53px]"
        }`}
      />

      <div className="relative bg-gray-100">
        {/* TITLE */}
        <div className="container mx-auto px-12 pt-10 lg:px-20">
          {/* title */}
          {locale === "uz" ? (
            <h2 className="monument-l text-2xl text-black md:text-4xl mb-12 items-start gap-2">
              <span className="relative after:absolute after:inset-0 after:top-1/2 after:z-[-1] after:h-[100%] after:w-full after:-translate-y-1/2 after:rotate-[-1deg] after:-skew-x-[8deg] after:rounded-[20px] after:bg-[#ffcc33] after:content-[''] sm:after:h-[110%]">
                Bizga Ishongan
              </span>
              <span className="group relative z-10 ml-4 -tracking-wide">
                <span className="relative z-10">Hamkorlar</span>
                <div
                  className={`pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 scale-x-[2.2] scale-y-[1.2] overflow-hidden transition-all duration-500 ${
                    locale == "ru" || locale == "en"
                      ? "scale-y-[3.7] scale-x-[2.5]"
                      : ""
                  }`}
                >
                  <Image
                    src={"/images/bg2.svg"}
                    width={999}
                    height={999}
                    loading="lazy"
                    alt="Image"
                  />
                </div>
              </span>
            </h2>
          ) : locale === "ru" ? (
            <h2 className="monument-l font-semibold text-2xl text-black md:text-4xl mb-12 items-start gap-2">
              <span className="relative after:absolute after:inset-0 after:top-1/2 after:z-[-1] after:h-[100%] after:w-full after:-translate-y-1/2 after:rotate-[-1deg] after:-skew-x-[8deg] after:rounded-[20px] after:bg-[#ffcc33] after:content-[''] sm:after:h-[110%]">
                Нам
              </span>
              <span className="group relative z-10 ml-4 -tracking-wide">
                <span className="relative z-10">доверяют</span>
                <div
                  className={`pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 scale-x-[2.2] scale-y-[1.2] overflow-hidden transition-all duration-500 ${
                    locale == "ru" || locale == "en"
                      ? "scale-y-[1.7] scale-x-[2.3]"
                      : ""
                  }`}
                >
                  <Image
                    src={"/images/bg2.svg"}
                    width={999}
                    height={999}
                    loading="lazy"
                    alt="Image"
                  />
                </div>
              </span>
            </h2>
          ) : (
            <h2 className="monument-l text-2xl text-black md:text-4xl mb-12 items-start gap-2">
              <span className="relative after:absolute after:inset-0 after:top-1/2 after:z-[-1] after:h-[100%] after:w-full after:-translate-y-1/2 after:rotate-[-1deg] after:-skew-x-[8deg] after:rounded-[20px] after:bg-[#ffcc33] after:content-[''] sm:after:h-[110%]">
              Trusted to
              </span>
              <span className="group relative z-10 ml-4 -tracking-wide">
                <span className="relative z-10">Us</span>
                <div
                  className={`pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 scale-x-[2.2] scale-y-[1.2] overflow-hidden transition-all duration-500 ${
                    locale == "ru" || locale == "en"
                      ? "scale-y-[3.7] scale-x-[2.5]"
                      : ""
                  }`}
                >
                  <Image
                    src={"/images/bg2.svg"}
                    width={999}
                    height={999}
                    loading="lazy"
                    alt="Image"
                  />
                </div>
              </span>
            </h2>
          )}
        </div>

        {/* ==== MAIN CONTENT ==== */}
        <div className="relative flex flex-col items-center">
          <div
            className={
              "pointer-events-none h-full w-1/4 bg-gradient-to-r to-transparent from-[#f0f0f0] absolute left-0 top-0 z-[2]"
            }
          />
          <Marquee autoFill speed={30}>
            <div className="flex md:gap-10 md:mx-5 h-[100px] items-center justify-center sm:h-[120px] md:h-[150px] lg:h-[180px] xl:h-[300px] select-none">
              {partners?.results?.map((item, index, arr) => {
                if (index < arr.length / 2) return;
                const fixedImg = String(item.image).replace(
                  "http://localhost:3000",
                  "https://back.saidoff.uz/api/v1/"
                );

                return (
                  <div
                    key={index}
                    className="relative h-full px-4 sm:px-6 group opacity-50 hover:opacity-100 transition-all duration-300 hover:grayscale-0 grayscale"
                  >
                    <div className="absolute flex justify-center items-center blur-2xl scale-90 opacity-0 transition-all duration-300 group-hover:opacity-100 top-0 left-1/2 -translate-x-1/2 h-full w-full  max-w-[100px] object-contain sm:max-w-[110px] md:max-w-[170px] lg:max-w-[280px] xl:max-w-[300px]">
                      <img
                        src={fixedImg}
                        alt={item.id}
                      />
                    </div>
                    <img
                      src={fixedImg}
                      alt={item.id}
                      className="h-full w-full max-w-[100px] object-contain sm:max-w-[110px] md:max-w-[170px] lg:max-w-[280px] xl:max-w-[300px]"
                    />
                  </div>
                );
              })}
            </div>
          </Marquee>
          <Marquee autoFill speed={30} direction="right">
            <div className="flex md:gap-10 md:mx-5 h-[100px] items-center justify-center sm:h-[120px] md:h-[150px] lg:h-[180px] xl:h-[300px] select-none">
              {partners?.results?.map((item, index, arr) => {
                if (index + 1 > arr.length / 2) return;
                const fixedImg = String(item.image).replace(
                  "http://localhost:8001",
                  "https://back.saidoff.uz/api/v1/"
                );

                return (
                  <div
                    key={index}
                    className="relative h-full px-4 sm:px-6 group opacity-50 hover:opacity-100 transition-all duration-300 hover:grayscale-0 grayscale"
                  >
                    <div className="absolute flex justify-center items-center blur-2xl scale-90 opacity-0 transition-all duration-300 group-hover:opacity-100 top-0 left-1/2 -translate-x-1/2 h-full w-full  max-w-[100px] object-contain sm:max-w-[110px] md:max-w-[170px] lg:max-w-[280px] xl:max-w-[300px]">
                      <img
                        src={fixedImg}
                        alt={item.id}
                      />
                    </div>
                    <img
                      src={fixedImg}
                      alt={item.id}
                      className="h-full w-full max-w-[100px] object-contain sm:max-w-[110px] md:max-w-[170px] lg:max-w-[280px] xl:max-w-[300px]"
                    />
                  </div>
                );
              })}
            </div>
          </Marquee>
          <div
            className={
              "pointer-events-none h-full w-1/4 bg-gradient-to-l to-transparent from-[#f0f0f0] absolute right-0 top-0 z-[2]"
            }
          />
        </div>
      </div>
    </section>
  );
};

export default Partners;
