"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { GetData } from "@/srcservice";
import AccordionIcon from "../../../../public/icons/AccordionIcon";
import { Icons } from "../../../../public/icons/icon";
import Tag from "@/srccomponents/Ui/Tag";
import { useTranslation } from "react-i18next";
import Link from "next/link";

const HomePageServices = () => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language;
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setData(await GetData("service-type"));
  };

  return (
    <section className="homePageServices">
      <Tag
        text={t("service_section_tag")}
        className={`max-md:translate-y-32 ${
          locale == "uz"
            ? "-translate-x-[113px] max-lg:-translate-x-[94px] max-md:-translate-x-[88px]"
            : locale == "ru"
            ? "-translate-x-[78px] max-lg:-translate-x-[68px]"
            : "-translate-x-[65px] max-lg:-translate-x-[56px]"
        } translate-y-16`}
      />
      <div className="container mx-auto px-6 py-[50px] lg:px-20" id="#srevices">
        {/* TITLE */}
        <div className="relative z-10 w-full">
          <div className="flex items-center flex-col">
            <div>
              {/* title */}
              <h1
                className={`mb-10 mt-5 text-[45px] font-extrabold leading-[60px] max-md:text-center max-md:text-3xl`}
              >
                {t("service_section_title1")}
                <span className="group relative z-10 ml-4 -tracking-wide">
                  <span className="relative z-10">
                    {t("service_section_title2")}
                  </span>
                  <div
                    className={`pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 -rotate-3 scale-[2.4] overflow-hidden transition-all duration-500 ${
                      locale == "ru"
                        ? "scale-x-[2.15] scale-y-[1.1] rotate-0"
                        : locale == "en"
                        ? "scale-x-[2.15] scale-y-[1.75] rotate-0"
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
                <span className="block">{t("header_services")}</span>
              </h1>
              <div className="">
                {/* subtitle */}
                <p className="mb-8 w-4/5 text-xl font-medium max-md:mx-auto max-md:text-center max-md:text-sm">
                  {t("home_service_text")}
                </p>
                {/* links-list */}
              </div>
            </div>
            {/* ===== MAIN CONTENT ===== */}
            <div className="max-lg:overflow-hidden">
              <div className="content">
                {/* === CONTENT === */}
                <div className="flex items-start max-xl:flex-col gap-[65px]">
                  {/* == LEFT == */}
                  <div className="w-full xl:w-[50%] accordion__container flex flex-col gap-y-5">
                    {data?.results?.map((item, index) => (
                      <div key={index} className={`accordion border`}>
                        <details
                          className="accordion__details"
                          name="service"
                          open
                        >
                          <summary className="accordion__summary">
                            <div className="flex items-center gap-x-[20px]">
                              <div className="accordion__summary--index">
                                {`0${index + 1}`}
                              </div>
                              <span
                                className="accordion__title font-extrabold text-base leading-normal xl:text-xl xl:leading-[64px]"
                                role="term"
                                aria-details="faq-1"
                              >
                                {item?.[`title_${locale}`]}
                              </span>
                            </div>
                            <div className="accordion_icon absolute right-0 top-[50%] translate-y-[-50%]">
                              <AccordionIcon />
                            </div>
                          </summary>
                        </details>

                        <div
                          className="accordion__content"
                          id="faq-1"
                          role="definition"
                        >
                          <div className="accordion__content-body">
                            {item?.services?.map((service) => (
                              <Link
                                className="text-sm font-extrabold leading-[26px] xl:text-xl xl:leading-[40px]"
                                href={`/services_service=${service?.id}`}
                                key={service?.id}
                              >
                                {service?.[`title_${locale}`]}
                              </Link>
                            ))}
                            <div className="service__link flex justify-center py-3 shadow-lg w-full">
                              <Link
                                href={`${locale}/services`}
                                className="text-primary font-semibold text-sm xl:text-[26px]"
                              >
                                {t("team_button")}
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* == RIGHT == */}
                  <div className="mt-4 grid grid-cols-2 gap-4 lg:mt-0 w-full xl:w-[50%]">
                    {/* image */}
                    <div className="md:row-span-2 max-md:col-span-2 rounded-[40px] overflow-hidden h-[600px] max-md:h-[300px]">
                      <Image
                        src={"/images/3.webp"}
                        width={600}
                        height={1}
                        alt="Image"
                        className={"h-full w-full object-cover"}
                      />
                    </div>
                    {/* link-card */}
                    <Link href={`/services`} className="group">
                      <div className="flex h-full w-full flex-col justify-between gap-y-10 rounded-[40px] bg-[#222222] px-5 pb-6 pt-8 max-sm:p-2 max-sm:px-4 max-sm:rounded-3xl">
                        <p className="text-xl font-medium leading-6 text-white max-lg:text-base max-sm:text-sm">
                          {locale === "uz"
                            ? "Xizmatlarimiz haqida batafsil bilib olishingiz mumkin"
                            : locale === "ru"
                            ? "Вы можете узнать больше о наших услугах"
                            : "You can learn more about our services"}
                        </p>
                        <div className="flex items-center justify-between gap-x-2">
                          <h3 className="text-3xl font-semibold text-white max-lg:text-xl max-sm:text-xs">
                            {t("team_button")}
                          </h3>
                          <div className="rounded-full bg-[#333333] p-2 transition-all group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary max-lg:p-1 max-md:p-0">
                            <Icons.Arrow500 className="w-[50px] -rotate-45 fill-white transition-all group-hover:-translate-y-1 group-hover:translate-x-1 max-lg:scale-75 max-md:w-8" />
                          </div>
                        </div>
                      </div>
                    </Link>

                    {/* link-card */}
                    <Link href={`/portfolio`} className="group">
                      <div className="flex h-full w-full flex-col justify-between gap-y-10 rounded-[40px] bg-[#ffcc33] px-5 pb-6 pt-8 max-sm:p-2 max-sm:px-4 max-sm:rounded-3xl">
                        <p className="text-xl font-medium leading-6 text-black max-lg:text-base max-sm:text-sm">
                          {locale === "uz"
                            ? "Portfoliomizni ko'rib qilgan ishlarimizni ko'rishingiz mumkin"
                            : locale === "ru"
                            ? "С нашими работами вы можете ознакомиться, просмотрев наше портфолио."
                            : "You can see our work by browsing our portfolio"}
                        </p>
                        <div className="flex items-center justify-between gap-x-2">
                          <h3 className="text-3xl font-semibold text-black max-lg:text-xl max-sm:text-xs">
                            {t("team_button")}
                          </h3>
                          <div className="rounded-full bg-white p-2 transition-all group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#333333]/50 max-lg:p-1 max-md:p-0">
                            <Icons.Arrow500 className="w-[50px] -rotate-45 fill-black transition-all group-hover:-translate-y-1 group-hover:translate-x-1 max-lg:scale-75 max-md:w-8" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePageServices;
