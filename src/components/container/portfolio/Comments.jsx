"use client";

import React, { useEffect, useState } from "react";
import Tag from "@/srccomponents/Ui/Tag";
import { GetData } from "@/srcservice";
import { useTranslation } from "react-i18next";

function Comments() {
  const [comments, setComments] = useState([]);
  const { t, i18n } = useTranslation();
  const locale = i18n.language;

  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    setComments(await GetData("feedback/?page_size=20"));
  };

  return (
    <section className="comments">
      <div className="mt-8 mb-20">
        <Tag
          text={t("feedbacks_tag")}
          className={`${
            locale == "uz"
              ? "-translate-x-[100px] max-lg:-translate-x-[85px] max-md:-translate-x-[80px]"
              : locale == "ru"
              ? "-translate-x-[44px] max-lg:-translate-x-[37px] max-md:-translate-x-[37px]"
              : "-translate-x-16 max-lg:-translate-x-14 max-md:-translate-x-[50px]"
          } -translate-y-4`}
        />
        <div>
          {/* TITLE */}
          <div className="relative z-10 w-full">
            <div className="container mx-auto w-11/12 mb-24">
              {/* title */}
              <h2 className="monument-l mx-10 mb-20 text-5xl max-md:text-3xl font-normal leading-[1.2] max-md:leading-10 text-black max-sm:text-center md:mb-20 md:leading-[96px]">
                <span
                  className={
                    "bg-primary rounded-tr-3xl rounded-bl-3xl rounded-br-xl rounded-tl-xl px-4 py-px"
                  }
                >
                  {t("clients_feedback")}
                </span>
              </h2>
            </div>
          </div>

          {/* ===== MAIN CONTENT ===== */}
          <div className="container mx-auto w-11/12">
            <div className="content mt-10">
              {/* COMMENTS LIST */}
              <ul className="grid grid-cols-1 items-stretch gap-x-6 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
                {comments?.results?.map((item, index) => {
                  return (
                    <li
                      key={index}
                      className="shadow-200 rounded-[30px] bg-white px-6 py-8 md:rounded-[50px] md:px-10 md:py-12"
                    >
                      {/* comment-user */}
                      <div className="mb-6 flex items-center gap-x-3 md:mb-8">
                        {/* user-image */}
                        <div className="relative aspect-square w-[50px] overflow-hidden rounded-full md:w-[66px]">
                          <img
                            src={item.image}
                            alt="Image"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        {/* user-info */}
                        <div className="">
                          {/* username */}
                          <h3 className="mb-1 text-[20px] font-semibold leading-[1.2] text-black md:text-[24px]">
                            {item.full_name}
                          </h3>
                          {/* role */}
                          <p className="text-[16px] leading-[1.2] text-neutral-700 md:text-[18px]">
                            {item[`profession_${locale}`]}
                          </p>
                        </div>
                      </div>

                      {/* comment-text */}
                      <div>
                        <p
                          className="text-[16px] leading-[1.2] tracking-wide md:text-[18px]"
                          dangerouslySetInnerHTML={{
                            __html: item[`message_${locale}`],
                          }}
                        >
                          {/* {item[`message_${locale}`]} */}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Comments;
