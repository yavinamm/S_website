"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Tag from "@/srccomponents/Ui/Tag";
import { GetData } from "@/srcservice";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";

const HomePageTeam = () => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language;
  const [showAll, setShowAll] = useState(false);
  const [team, setTeam] = useState([]);
  const path = usePathname();

  const isAboutPage = path === `/${locale}/about`;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const data = await GetData("team");
      setTeam(data?.results || []);
    } catch (error) {
      console.error("Failed to fetch team data:", error);
    }
  };

  return (
    <section className="homePageTeam">
      <Tag
        text={t("team_tag")}
        className={`max-lg:translate-y-32 mt-10 ${
          locale === "uz"
            ? "-translate-x-[108px] max-lg:-translate-x-[91px]"
            : locale === "ru"
            ? "-translate-x-[88px] max-lg:-translate-x-[75px]"
            : "-translate-x-[55px] max-lg:-translate-x-[45px]"
        }`}
      />
      <div className="container mx-auto px-6 lg:px-20 mt-[120px] mb-[60px]">
        <h1 className="text-xl md:text-4xl">
          {t("team_title1")} <br />
          <span className="mt-2 inline-block rounded-bl-xl rounded-tr-xl bg-[#ffcc33] px-4 py-2 text-2xl md:text-4xl">
            {t("team_title2")}
          </span>
        </h1>
        <div className="w-full py-10">
          <div className="grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-md:grid-cols-1">
            {(showAll && isAboutPage ? team : team.slice(0, 4)).map(
              (member, index) => (
                <div
                  key={member.id || index}
                  className="group mx-2 h-full cursor-pointer flex-col items-center justify-between"
                >
                  <div className="w-full rounded-lg overflow-hidden bg-gray-300 transition-all hover:bg-primary">
                    <img
                      src={member.image}
                      alt={member.full_name}
                      className="pointer-events-none w-full h-auto md:h-[285px] lg:h-[180px] xl:h-[230px] 2xl:h-[300px]"
                    />
                  </div>
                  <p className="monument-l mt-4 text-xs lg:text-[9px] xl:text-[11px] 2xl:text-sm text-black/60 font-light teamMember_occupation">
                    {member[`occupation_${locale}`]}
                  </p>
                  <h2 className="text-xl lg:text-base 2xl:text-xl font-bold">
                    {member.full_name}
                  </h2>
                </div>
              )
            )}
          </div>

          {team.length > 4 && isAboutPage && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setShowAll(!showAll)}
                className="bg-[#ffcc33] px-4 py-2 text-black font-semibold rounded-2xl"
              >
                {showAll ? t("show_less") : t("show_more")}
              </button>
            </div>
          )}

          {/* "Learn more" button */}
          {!isAboutPage && (
            <div className="mt-8 text-center">
              <Link
                href={`/${locale}/about`}
                className="bg-[#ffcc33] px-4 py-2 text-black font-semibold rounded-2xl"
              >
                {t("team_button")}
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HomePageTeam;
