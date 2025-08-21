"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { GetData } from "@/srcservice";
import { useTranslation } from "react-i18next";
import Link from "next/link";

const ServicesMain = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { i18n } = useTranslation();
  const locale = i18n.language;

  useEffect(() => {
    const fetchData = async () => {
      const result = await GetData("service-type");
      setData(result);
      setLoading(false);
    };

    fetchData();
  }, []);

  return (
    <section className="pt-[182px] pb-[82px] md:pt-[232px] md:pb-[164px] bg-[#222222] services-page">
      <div className="container mx-auto px-5 flex flex-col gap-y-[120px]">
        {loading ? (
          <span className="loader"></span>
        ) : (
          data?.results?.map((item, index) => (
            <div key={index}>
              <h2 className="service_item-title text-[24px] md:text-[32px] leading-[175%] uppercase text-primary text-center mb-[80px] last:mt-[80px] font-extrabold">
                {`${item?.[`title_${locale}`]}`}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[60px] lg:gap-x-[120px] gap-y-[40px] lg:gap-y-[100px]">
                {item?.services?.map((service) => (
                  <Link
                    href={`/services_service=${service?.id}`}
                    key={service.id}
                    className="service_item-link flex justify-center md:justify-start items-center gap-x-[16px] lg:gap-x-[36px] services_card"
                  >
                    <div>
                      <Image
                        src={service?.service_info[0]?.icon}
                        className="min-w-[100px] h-[100px] lg:min-w-[163px] lg:h-[163px] grayscale"
                        width={163}
                        height={163}
                        alt="Service icon"
                      />
                    </div>
                    <div className="flex flex-col gap-y-5">
                      <h4 className="font-bold text-base md:text-lg lg:text-[25px] text-white uppercase leading-[128%]">
                        {`${service?.[`title_${locale}`]}`}
                      </h4>
                      <p className="font-normal text-xs md:text-sm lg:text-base leading-[142%] text-white">
                        {service?.service_info[0]?.[`title_${locale}`]}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default ServicesMain;
