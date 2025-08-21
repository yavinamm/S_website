"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { GetData } from "@/srcservice";
import Tag from "@/srccomponents/Ui/Tag";
import { BackCardLink, BHLACKNIStar } from "../../../../public/icons/icons";
import { useTranslation } from "react-i18next";

const PortfolioProjects = () => {
  const [type, setType] = useState("all");
  const [types, setTypes] = useState([]);
  const [projects, setProjects] = useState([]);
  const { t, i18n } = useTranslation();
  const locale = i18n.language;

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    if (projects.length) {
      getUniqueTypes();
    }
  }, [projects]);

  const fetchProjects = async () => {
    const projectData = await GetData("projects/?page_size=20");
    setProjects(projectData?.results || []);
  };

  function getUniqueTypes() {
    let storeTypes = [];

    projects.map((item) => {
      if (item?.tags?.[0]) {
        storeTypes.push(item.tags[0][`title_${locale}`]);
      }
    });

    const uniqueTypes = [...new Set(storeTypes)];

    setTypes(uniqueTypes);
  }

  return (
    <section className="portfolio_projects">
      <Tag
        text={"Portfolio"}
        className={"-translate-x-12 translate-y-4 max-lg:-translate-x-10"}
      />
      <div className="container relative mx-auto px-6 pb-20 pt-40 lg:px-20">
        <div className="max-md:flex max-md:flex-col">
          <h1 className="mb-1 text-5xl max-xl:text-3xl max-md:text-center max-md:text-2xl">
            {t("projects_section_title")}
          </h1>
          <span className="group relative z-10 text-5xl -tracking-wide max-xl:text-3xl max-md:mx-auto max-md:text-center max-md:text-2xl">
            <span className="monument-l relative z-10">
              <span className={"relative z-[1] font-bold"}>
                {t("projects_section_title1")}
              </span>
              <div
                className={`pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-y-1/2 -translate-x-1/2 rotate-1 ${
                  locale == "uz" ? "scale-[2.2] scale-y-[1.6]" : "scale-[2.4]"
                } overflow-hidden rounded-2xl`}
              >
                <Image
                  src={"/images/Header/TextBG.svg"}
                  width={999}
                  height={999}
                  alt="Portfolio image"
                />
              </div>
            </span>
          </span>
        </div>
        <div className="relative pt-14 py-10">
          <ul className="flex overflow-x-auto py-2 px-20 gap-4 text-black max-lg:gap-2 relative">
            <li
              onClick={() => {
                setType("all");
              }}
              className={`${
                type === "all"
                  ? "pointer-events-none bg-primary border border-primary"
                  : "cursor-pointer border border-[#e0e0e0] bg-[#f5f5f5] hover:border-primary hover:shadow-xl"
              } rounded-[50px] px-7 py-4 transition-all duration-500 max-lg:px-4 max-lg:py-2`}
            >
              <h1 className="monument-l text-xl text-black max-lg:text-base">
                {locale == "uz" ? "Hammasi" : locale == "ru" ? "Все" : "All"}
              </h1>
            </li>
            {types?.map((t, i) => (
              <li
                key={i}
                onClick={() => {
                  setType(t);
                }}
                className={`${
                  type == t
                    ? "pointer-events-none bg-primary border border-primary"
                    : "cursor-pointer border border-[#e0e0e0] bg-[#f5f5f5] hover:border-primary hover:shadow-xl"
                } rounded-[50px] px-7 py-4 transition-all duration-500 max-lg:px-4 max-lg:py-2`}
              >
                <h1 className="monument-l text-xl text-black max-lg:text-base text-nowrap">
                  {t}
                </h1>
              </li>
            ))}
          </ul>
          <div
            className={
              "pointer-events-none absolute w-32 h-full right-0 top-0 bg-gradient-to-l from-[#f0f0f0] to-transparent"
            }
          ></div>

          <div
            className={
              "pointer-events-none absolute w-32 h-full left-0 top-0 bg-gradient-to-r from-[#f0f0f0] to-transparent"
            }
          ></div>
        </div>
        <div className="grid grid-cols-3 gap-16 max-xl:gap-8 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-12">
          {projects
            ?.filter((p) => {
              if (type == "all") {
                return true;
              } else {
                let temp = false;
                p.tags.forEach((e) => {
                  if (e[`title_${locale}`] == type) {
                    temp = true;
                  }
                });
                return temp;
              }
            })
            .map((p, i) => (
              <div
                key={i}
                className="group rounded-[50px] bg-[#dedede] transition-all hover:bg-[#222222] max-lg:rounded-2xl"
              >
                <div className="overflow-hidden rounded-[50px] max-lg:rounded-2xl">
                  <img
                    src={p.image}
                    alt="card"
                    className="rounded-[50px] w-full h-[300px] object-cover transition-all group-hover:-translate-y-10 group-hover:translate-x-10 max-lg:rounded-2xl"
                  />
                </div>
                <div className="relative flex flex-col items-center justify-center gap-4 p-5 pb-20 max-xl:pb-16 max-md:p-1 max-md:py-3 max-md:pb-16">
                  <ul className="flex flex-wrap justify-between gap-2 max-xl:gap-1">
                    {p.tags.map((e) => (
                      <li
                        key={e.id + (i * 2.1) / 3}
                        className="serviceType monument-l flex items-center justify-center gap-2 rounded-3xl bg-primary px-4 py-3 text-xs tracking-wide max-xl:gap-1 max-xl:px-2 max-xl:py-2"
                      >
                        {e[`title_${locale}`]}{" "}
                        <BHLACKNIStar className={"h-4"} />
                      </li>
                    ))}
                  </ul>
                  <h3 className="relative z-10 text-center text-4xl font-extrabold transition-all group-hover:text-white max-xl:text-4xl">
                    {p[`title_${locale}`]}
                  </h3>
                  <div className="absolute bottom-0 flex h-32 w-full items-center justify-center rounded-[50px] max-lg:rounded-2xl bg-[#222222] opacity-0 transition-all group-hover:translate-y-10 group-hover:opacity-100">
                    <Link
                      href={p?.link !== null ? p?.link : "#"}
                      className="flex h-0 w-20 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary transition-all group-hover:h-20"
                    >
                      <BackCardLink />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioProjects;
