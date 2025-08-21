"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { GetData } from "@/srcservice";
import { GreenStar, Loading } from "../../../../public/icons/icons";
import { useTranslation } from "react-i18next";

const ServiceMain = () => {
  const [data, setData] = useState(null);
  const [tooltipVisible, setTooltipVisible] = useState({ title: null, description: null });
  const pathname = usePathname();
  const id = pathname.split("=")[1];
  const { i18n } = useTranslation();
  const locale = i18n.language;

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    const response = await GetData(`services/${id}`);
    setData(response);
  };

  const handleTooltipToggle = (type, index) => {
    setTooltipVisible((prev) => ({
      title: type === "title" ? (prev.title === index ? null : index) : null,
      description: type === "description" ? (prev.description === index ? null : index) : null,
    }));
  };

  if (!data || data?.service_info?.length === 0) {
    return (
      <div className="relative py-60 w-full">
        <div className="absolute flex justify-center items-center py-60 w-full overflow-hidden left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative scale-[10]">
            <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xs scale-[0.2]">
              Loading...
            </h2>
            <Loading className="text-primary relative z-[1]" />
            <div className="absolute text-[#22222] top-1/2 blur-[0.5px] opacity-60 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <Loading />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-5 py-20 flex flex-col gap-y-80 md:gap-y-60 -mt-60 max-lg:-mt-40 max-sm:-mt-32">
      {data.service_info.map((item, index) => {
        const isOdd = index % 2 !== 0;
        const title = item[`title_${locale}`];
        const description = item[`description_${locale}`];

        return (
          <div
            key={index}
            className={`service___item relative ${isOdd ? "left-aligned-class" : "right-aligned-class"}`}
          >
            <img
              src={item.image}
              alt={title}
              className="w-full rounded-[40px] max-md:rounded-3xl object-cover min-h-[450px] max-h-[680px]"
            />
            <div
              className={`abs absolute bg-white rounded-3xl p-6 py-8 shadow-xl w-[600px] h-fit max-md:w-80 ${
                isOdd ? "right-40 max-lg:right-5" : "left-40 max-lg:left-5"
              } -bottom-[3rem] max-lg:-bottom-[5rem] max-sm:scale-90 max-sm:-right-5 z-10 max-md:-bottom-32 lg:scale-125`}
            >
              {/* Заголовок */}
              <span
                className="relative z-10 monument-l font-extrabold bg-primary px-2 py-1 rounded-tl-md rounded-br-md rounded-tr-xl rounded-bl-xl"
                title={title}
                onClick={() => handleTooltipToggle("title", index)}
              >
                {title.length > 50 ? `${title.slice(0, 50)}...` : title}
              </span>

              {/* Tooltip для заголовка на touch устройствах */}
              {tooltipVisible.title === index && (
                <div className="absolute bg-black w-4/5 text-white text-xs px-2 py-1 rounded-md top-[40%] left-1/2 -translate-x-1/2 z-[999]">
                  {title}
                </div>
              )}

              {/* Описание */}
              <p
                className="relative mt-4 text-xs max-md:text-xs font-bold"
                title={description}
                onClick={() => handleTooltipToggle("description", index)}
              >
                {description.length > 250 ? `${description.slice(0, 250)}...` : description}
              </p>

              {/* Tooltip для описания на touch устройствах */}
              {tooltipVisible.description === index && (
                <div className="absolute w-4/5 bg-black text-white text-xs px-2 py-1 rounded-md top-[90%] left-1/2 -translate-x-1/2 z-[999]">
                  {description}
                </div>
              )}

              {/* Иконка звезды */}
              {!isOdd && (
                <div className="absolute -right-5 -bottom-5">
                  <GreenStar className="w-16 h-16" />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ServiceMain;
