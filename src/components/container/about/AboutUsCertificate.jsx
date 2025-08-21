"use client";

import React, { useEffect, useState } from "react";
import { GetData } from "@/srcservice";
import { GreenStar } from "../../../../public/icons/icons";
import { useTranslation } from "react-i18next";

const AboutUsCertificate = () => {
  const [data, setData] = useState([]);
  const { i18n } = useTranslation();
  const locale = i18n.language;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setData(await GetData("certificate"));
  };

  return (
    <section className="about_certificate">
      {data?.results?.map((item, index) => (
        <div
          key={index}
          className="relative container mx-auto px-6 lg:px-20 py-4"
        >
          <div className="relative rounded-[50px] shadow-xl bg-white py-20 max-xl:py-12 max-lg:flex-col gap-8 px-16 max-md:px-8 flex justify-between items-center border">
            <div className="absolute -top-12 -left-12 group">
              <GreenStar
                className={
                  "scale-90 group-hover:scale-100 transition-all group-hover:rotate-6 duration-300"
                }
              />
              <GreenStar
                className={
                  "absolute top-0 left-0 scale-75 group-hover:scale-[0.8] group-hover:-rotate-[20deg] transition-all opacity-50 duration-500"
                }
              />
            </div>
            <div className="flex flex-col gap-10 max-md:overflow-hidden">
              <h1 className="font-extrabold text-5xl max-xl:text-3xl max-lg:text-center max-md:text-2xl">
                {`${item?.[`title_${locale}`]}`}
              </h1>
              <p className="font-medium text-xl w-[60%] max-xl:text-base max-lg:text-center max-lg:mx-auto max-md:w-full max-md:text-sm">
                {`${item?.[`information_${locale}`]}`}
              </p>
            </div>
            <div className="max-md:overflow-hidden w-full lg:w-[50%]">
              <img src={item.image} alt="certificate" />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default AboutUsCertificate;
