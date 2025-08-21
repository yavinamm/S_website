"use client";

import Image from "next/image";
import React from "react";
// import Logo from "../../../../public/images/saidoff_logo.png";
import { useTranslation } from "react-i18next";

const OverviewGoals = () => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language;

  return (
    <section className="relative py-[60px] goals">
      <h3
        className={`absolute top-[120px] font-bold ${
          locale === "uz"
            ? "-left-[116px] lg:-left-[138px]"
            : locale === "en"
            ? "-left-[50px] lg:-left-[60px]"
            : "-left-[80px] lg:-left-[95px]"
        } -rotate-90 rounded-xl bg-primary  px-4 py-1 text-lg  md:py-2 md:text-xl  lg:py-2 lg:text-2xl`}
      >
        {t("goals_section_tag")}
      </h3>
      <div className="container mx-auto px-6 lg:px-20">
        {locale === "uz" ? (
          <h2 className="monument-l text-2xl px-6 text-black md:text-4xl mb-12 items-start gap-2">
            Bizni Qadriyat va <br />
            <span className="mt-2 inline-block rounded-bl-xl rounded-tr-xl bg-[#ffcc33] px-4 py-2 text-2xl md:text-4xl">
              Maqsadlarimiz
            </span>
          </h2>
        ) : locale === "ru" ? (
          <h2 className="monument-l text-2xl px-6 text-black md:text-4xl mb-12 items-start gap-2">
            Наша ценность и Наши <br />
            <span className="mt-2 inline-block rounded-bl-xl rounded-tr-xl bg-[#ffcc33] px-4 py-2 text-2xl md:text-4xl">
              Цели
            </span>
          </h2>
        ) : (
          <h2 className="monument-l text-2xl px-6 text-black md:text-4xl mb-12 items-start gap-2">
            Our Value and Our <br />
            <span className="mt-2 inline-block rounded-bl-xl rounded-tr-xl bg-[#ffcc33] px-4 py-2 text-2xl md:text-4xl">
              Goals
            </span>
          </h2>
        )}
        <ul className="goals__list flex flex-col gap-y-4">
          <li className="flex gap-x-[15px] items-center border-b-2 border-[#B9B9B9] pt-8 pb-4">
            <div className="relative min-w-[45px]">
              <Image
                src={"../../../icons/goals_icon1.svg"}
                width={50}
                height={50}
                alt="List icon"
              />
            </div>
            <div>
              <p className="text-[16px] md:text-xl lg:text-2xl xl:text-[32px] font-bold">
                {t("value_text1")}
              </p>
            </div>
          </li>
          <li className="flex gap-x-[15px] items-center border-b-2 border-[#B9B9B9] pt-8 pb-4">
            <div className="relative min-w-[45px]">
              <Image
                src={"../../../icons/goals_icon2.svg"}
                width={50}
                height={50}
                alt="List icon"
              />
            </div>
            <div>
              <p className="text-[16px] md:text-xl lg:text-2xl xl:text-[32px] font-bold">
                {t("value_text2")}
              </p>
            </div>
          </li>
          <li className="flex gap-x-[15px] items-center border-b-2 border-[#B9B9B9] pt-8 pb-4">
            <div className="relative min-w-[45px]">
              <Image
                src={"../../../icons/goals_icon3.svg"}
                width={50}
                height={50}
                alt="List icon"
              />
            </div>
            <div>
              <p className="text-[16px] md:text-xl lg:text-2xl xl:text-[32px] font-bold">
                {t("value_text3")}
              </p>
            </div>
          </li>
          <li className="flex gap-x-[15px] items-center border-b-2 border-[#B9B9B9] pt-8 pb-4">
            <div className="relative min-w-[45px]">
              <Image
                src={"../../../icons/goals_icon4.svg"}
                width={50}
                height={50}
                alt="List icon"
              />
            </div>
            <div>
              <p className="text-[16px] md:text-xl lg:text-2xl xl:text-[32px] font-bold">
                {t("value_text4")}
              </p>
            </div>
          </li>
        </ul>

        {/* <div className="flex flex-col lg:flex-row gap-x-[86px] items-center shadow-md rounded-[25px] lg:rounded-[50px] bg-white mt-[120px]">
          <div className="w-full lg:min-w-[45%] h-[270px] md:h-[420px] lg:min-h-[400px] relative">
            <Image
              className="w-full h-full absolute top-0 left-0"
              src={Logo}
              width={9999}
              height={9999}
              alt="Image"
            />
          </div>
          <div className="flex flex-col justify-between gap-y-10 py-[32px] lg:py-[64px] px-[24px] lg:px-0 lg:pr-[86px] goal_card">
            <div className="flex flex-col gap-y-[32px]">
              <div className="flex flex-col gap-y-4">
                <h5 className="font-semibold text-xl lg:text-[30px]">
                  {locale === "uz" || "en"
                    ? "Saidaxror Saidmuhammad o'g'li"
                    : "Саидахрор Саидмухаммад угли"}
                </h5>
                <span className="text-sm text-[#3F3F3F]">
                  {t("goals_span")}
                </span>
              </div>

              <p className="text-base xl:text-xl font-medium">
                {t("goals_card_text")}
              </p>
            </div>
            <h4 className="font-medium text-2xl lg:text-4xl">Saidoff Group</h4>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default OverviewGoals;
