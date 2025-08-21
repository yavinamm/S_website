"use client";
import { GetData } from "@/srcservice";
import React, { useEffect, useState } from "react";
import UpArrow from "../../../../public/icons/up.svg";
import DownArrow from "../../../../public/icons/down.svg";
import Tag from "@/srccomponents/Ui/Tag";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Loading } from "public/icons/icons";

const Faq = () => {
  const [faq, setFaq] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const { t, i18n } = useTranslation();
  const locale = i18n.language;

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setFaq(await GetData("faq"));
  };

  return (
    <section className="faq">
      <Tag text={"FAQ"} className={"-translate-x-[19px] -translate-y-"} />
      <div className="container mx-auto px-6 flex items-center mb-6 mt-[60px]">
        <div className="ml-4 flex-grow text-center mt-6 ">
          <h1 className="text-lg md:text-4xl lg:text-4xl">
            {t("faq_question")} <br />
            <span className="bg-primary rounded-tr-2xl rounded-bl-2xl rounded-br-lg rounded-tl-lg px-4 py-1 text-xl md:text-4xl inline-block">
              {t("faq_answer")}
            </span>
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-6 mb-20">
        <div className="mt-10 max-w-3xl mx-auto">
          {faq?.results?.length > 0 ? (
            faq?.results?.map((item, index) => (
              <div key={item.id || index} className="mb-4 border-b-2">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex justify-between items-center w-full py-4 text-left text-lg md:text-xl font-semibold"
                >
                  <span className="flex-grow font-semibold">
                    {item[`question_${locale}`]}
                  </span>
                  <span className="text-xl ml-2">
                    {activeIndex === index ? (
                      <Image
                        src={UpArrow}
                        alt="Collapse"
                        width={16}
                        height={16}
                      />
                    ) : (
                      <Image
                        src={DownArrow}
                        alt="Expand"
                        width={16}
                        height={16}
                      />
                    )}
                  </span>
                </button>
                <div
                  className={`transition-all duration-500 ease-out ${
                    activeIndex === index
                      ? "max-h-[100px] opacity-400"
                      : "max-h-0 opacity-400"
                  } overflow-hidden`}
                >
                  <div className="text-gray-600 py-4 text-sm md:text-base">
                    {item[`answer_${locale}`]}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className={"relative py-60 w-full"}>
              <div
                className={
                  "absolute flex justify-center items-center py-60 w-full overflow-hidden left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                }
              >
                <div className={"relative scale-[10]"}>
                  <h2
                    className={
                      "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xs scale-[0.2]"
                    }
                  >
                    Loading...
                  </h2>
                  <Loading className={"text-primary relative z-[1]"} />
                  <div
                    className={
                      "absolute text-[#22222] top-1/2 blur-[0.5px] opacity-60 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    }
                  >
                    <Loading />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Faq;
