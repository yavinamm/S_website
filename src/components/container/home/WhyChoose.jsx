"use client";

import React from "react";
import Tag from "@/srccomponents/Ui/Tag";
import Image from "next/image";
import { GreenStar } from "../../../../public/icons/icons";
import { useTranslation } from "react-i18next";

const WhyChoose = () => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language;

  return (
    <section className="whyChoose_us">
      <Tag
        text={t("why_section_tag")}
        className={`translate-y-52 max-md:translate-y-44 ${
          locale == "uz"
            ? "-translate-x-[81px] max-md:-translate-x-[65px]"
            : locale == "ru"
            ? "-translate-x-[28px] max-md:-translate-x-[25px]"
            : "-translate-x-[50px] max-md:-translate-x-[41px]"
        }`}
      />
      <div className="container relative mx-auto mt-20 px-6 py-12 md:mt-32 md:py-24 lg:px-20 max-lg:overflow-hidden">
        <div className="grid grid-cols-2 max-md:grid-cols-1 items-center justify-center gap-6 md:mb-20">
          <h1 className="text-5xl max-lg:text-4xl max-md:text-center max-sm:text-2xl max-md:px-2">
            {t("why_section_title")}
            <span className="group relative z-10 ml-4 -tracking-wide">
              <span className="relative z-10">{t("why_us")}</span>
              <div
                className={`pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 scale-[2.4] overflow-hidden transition-all duration-500 ${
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
            <span
              className={`text-4xl max-lg:text-3xl max-sm:text-2xl ${
                locale == "ru" || locale == "en" ? "hidden" : ""
              }`}
            >
              {" "} Tanlashingiz kerak
            </span>
          </h1>
          <p className="text-sm font-black mx-auto max-md:text-center max-md:text-lg max-sm:w-4/5 lg:text-lg">
            {t("why_section_text")}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1 max-md:gap-6 max-md:mt-5">
          <div className="relative h-full w-full md:col-span-2 md:row-span-2 max-md:order-2">
            <div className="absolute left-0 top-0 z-10 -translate-x-1/3 -translate-y-1/3 max-md:scale-90">
              <GreenStar />
            </div>
            {/* <Image
              src="/images/1.webp"
              alt="1"
              width={999}
              height={1}
              loading="lazy"
              className="h-full w-full rounded-[30px] object-cover"
            /> */}
          </div>
          <Image
            src="/images/2.webp"
            alt="2"
            width={999}
            height={1}
            loading="lazy"
            className="h-full w-full rounded-[30px] object-cover max-md:order-1"
          />
          <Image
            src="/images/3.webp"
            alt="3"
            width={999}
            height={1}
            loading="lazy"
            className="h-full w-full rounded-[30px] object-cover max-md:order-3"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
