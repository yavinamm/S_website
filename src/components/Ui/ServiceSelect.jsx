"use client";

import Link from "next/link";
import React, { Suspense, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const ServicesSelect = ({ hide, data }) => {
  const { i18n } = useTranslation();
  const locale = i18n.language;

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div
        onMouseLeave={hide}
        className="service_dropdown min-w-[500px] lg:min-w-[700px] w-full p-5 lg:p-10 bg-[#4A4A4A] rounded-[33px] gap-x-[20px] gap-y-[60px] flex justify-between absolute top-[30px] left-[50%] translate-x-[-50%] z-10"
      >
        <span className="loader"></span>
      </div>
    );
  }

  return (
    <Suspense fallback={<span className="loader"></span>}>
      <div
        onMouseLeave={hide}
        className="service_dropdown min-w-[500px] lg:min-w-[700px] w-full p-5 lg:p-10 bg-[#4A4A4A] rounded-[33px] gap-x-[20px] gap-y-[60px] flex justify-between absolute top-[30px] left-[50%] translate-x-[-50%] z-10"
      >
        {data?.map((item, index) => (
          <div key={index} className="block">
            <h3 className="xl:text-[20px] 2xl:text-lg w-full text-lg text-primary mb-5">{`${
              item?.[`title_${locale}`]
            }`}</h3>
            <ul className="flex flex-col items-start gap-y-2">
              {item?.services?.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={`/services_service=${link.id}`}
                    className="flex items-center gap-x-2 w-fit all_services_link"
                    onClick={hide}
                  >
                    <span className="text-base font-bold uppercase text-white">{`${
                      link?.[`title_${locale}`]
                    }`}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Suspense>
  );
};

export default ServicesSelect;
