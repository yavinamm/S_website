"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import {
  Done,
  NavStar,
  OptionArrow,
  Uploading,
} from "../../../../public/icons/icons.jsx";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { GetData } from "@/srcservice/index.js";

const HomePageHero = () => {
  const [contact, setContact] = useState(false);

  const { t, i18n } = useTranslation();
  const locale = i18n.language;

  const [services, setServices] = useState([]);
  const [service, setService] = useState("");
  const [serviceSellect, setServiceSellect] = useState(false);
  const [selectErr, setSelectErr] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    phone_number: "",
    services: null,
    message: "",
  });
  const [isSending, setSend] = useState(false);
  const [isDone, setDone] = useState(false);

  useEffect(() => {
    if (contact) {
      document.body.style.overflowY = "hidden";
    } else {
      document.body.style.overflowY = "auto";
      setSelectErr(false);
      setServiceSellect(false);
    }
  }, [contact]);

  const handleServiceSelect = (ser) => {
    setService(ser);
    setFormData((prevFormData) => ({
      ...prevFormData,
      services: ser.id,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handlePhoneNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");

    if (value.length <= 9) {
      value = value.replace(
        /(\d{2})(\d{1,3})?(\d{1,2})?(\d{1,2})?/,
        (match, p1, p2, p3, p4) => {
          let formatted = p1;
          if (p2) formatted += " " + p2;
          if (p3) formatted += " " + p3;
          if (p4) formatted += " " + p4;
          return formatted;
        }
      );
    }

    setFormData((prevFormData) => ({
      ...prevFormData,
      phone_number: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.full_name || !formData.phone_number) {
      console.error("All fields must be filled.");
      return;
    }

    try {
      setSend(true);
      const response = await axios.post(
        "https://back.saidoff.uz/api/v1/order/",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Success:", response.data);
      setFormData({
        full_name: "",
        phone_number: "",
        services: null,
        message: "",
      });
      setService("");
    } catch (error) {
      console.error("Error sending data:", error);
    } finally {
      setFormData({
        full_name: "",
        phone_number: "",
        services: null,
        message: "",
      });
      setService("");
      setSend(false);
    }
  };

  const fetchData = async () => {
    const getServices = await GetData("services");
    setServices(getServices.results);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <div className="relative h-[1000px] overflow-hidden bg-[#222222] pb-32 max-xl:h-[800px] max-xl:pb-24 max-lg:h-[900px] max-md:h-[800px]">
        <Image
          src={"/images/Header/Header_bg.jpeg"}
          width={999}
          height={999}
          alt="lines"
          className="absolute h-full w-full object-fill"
          priority
        />
        <div className="homePage__hero absolute left-0 top-0 h-full w-full py-80 max-md:py-44">
          <div className="container mx-auto flex flex-col items-center justify-center px-6 max-md:text-center">
            {locale == "uz" ? (
              <div className="container mx-auto flex flex-col items-center justify-center max-md:text-center">
                <h1 className="group relative text-[100px] font-medium text-white max-xl:text-6xl">
                  <span className="relative z-10 tracking-wide text-[#222222] md:mr-10">
                    Saidoff
                  </span>
                  <div className="pointer-events-none absolute left-0 top-0 -translate-x-[11rem] -translate-y-6 scale-[0.65] overflow-hidden transition-all duration-500 group-hover:scale-[0.68] max-xl:-translate-x-32 max-xl:-translate-y-8 max-md:-translate-x-0 max-md:-translate-y-2 max-md:scale-110">
                    <Image
                      src={"/images/Header/TextBG.svg"}
                      width={999}
                      height={999}
                      alt="Image"
                    />
                  </div>
                  <span className="max-md:hidden">Bilan</span>
                </h1>
                <h1 className="mt-2 text-4xl font-medium text-white md:hidden">
                  Bilan Birga
                </h1>
                <h1 className="text-[68px] font-medium leading-none text-white max-xl:mt-2 max-xl:text-4xl max-md:text-3xl">
                  <span className="max-md:hidden">Birga</span> hammasi oson
                </h1>
              </div>
            ) : locale == "ru" ? (
              <div className="container mx-auto flex flex-col items-center justify-center max-md:text-center">
                <h1 className="text-8xl font-medium text-white max-xl:text-6xl max-sm:text-5xl">
                  Всё легче с
                </h1>
                <h1 className="group relative text-9xl font-medium text-white max-xl:text-6xl mt-5">
                  {/* <span className="text-8xl">с</span> */}
                  <span className="relative tracking-wide text-[#222222]">
                    <span className="relative z-10">Saidoff</span>
                    <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-[2.1] overflow-hidden transition-all duration-500">
                      <Image
                        src={"/images/Header/TextBG.svg"}
                        width={999}
                        height={999}
                        alt="Image"
                      />
                    </div>
                  </span>
                </h1>
              </div>
            ) : (
              <div className="container mx-auto flex flex-col items-center justify-center max-md:text-center">
                <h1 className="text-7xl font-medium text-white max-xl:text-4xl">
                  Everything is easy
                </h1>
                <h1 className="group relative text-9xl font-medium text-white max-xl:text-6xl sm:mt-5">
                  <span className="text-8xl max-xl:text-5xl">with</span>
                  <br className="sm:hidden" />
                  <span className="relative tracking-wide text-[#222222] sm:ml-8">
                    <span className="relative z-10">Saidoff</span>
                    <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-[2.1] overflow-hidden transition-all duration-500">
                      <Image
                        src={"/images/Header/TextBG.svg"}
                        width={999}
                        height={999}
                        alt="image"
                      />
                    </div>
                  </span>
                </h1>
              </div>
            )}
            <p className="mt-10 w-[78%] text-center text-2xl text-white max-xl:mt-5 max-xl:text-lg max-md:w-full max-md:text-sm homeHero_desc">
              {t("home_hero_text")}
            </p>
            <button
              style={{
                boxShadow: "inset -4px -6px 0px 0px rgba(0, 0, 0, 0.25)",
              }}
              className={`group mt-24 md:hidden relative rounded-3xl bg-primary px-10 py-4 top-0 text-xl transition-all hover:scale-105`}
              onClick={() => {
                setContact(true);
              }}
            >
              <div
                className={
                  "absolute left-0 top-0 scale-150 transition-all group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:-rotate-12 group-hover:scale-[1.75] max-lg:-left-1 max-lg:-top-1"
                }
              >
                <NavStar />
              </div>
              <h3>{t("header_contact")}</h3>
            </button>
          </div>
        </div>
      </div>
      <div className="absolute top-[780px] w-full max-xl:top-[525px] max-xl:py-20 max-lg:top-[670px] max-lg:overflow-hidden max-md:top-[560px] max-sm:top-[625px]">
        <div className="flex px-6 xl:container max-lg:w-[120vw] max-lg:-translate-x-16 max-md:-translate-x-14 xl:mx-auto">
          <div className="group relative h-80 w-full -translate-y-3 rotate-6 scale-110 transition-all hover:z-10 hover:scale-[1.15] max-lg:h-60 max-md:h-52 max-sm:h-28">
            <div className="h-full w-full rounded-[2.5rem] max-md:rounded-3xl bg-[url(/images/1.webp)] bg-cover bg-center shadow-xl group-hover:shadow-2xl"></div>
          </div>
          <div className="group relative h-80 w-full translate-y-3 -rotate-3 scale-110 transition-all hover:z-10 hover:scale-[1.15] max-lg:h-60 max-md:h-52 max-sm:h-28">
            <div className="h-full w-full rounded-[2.5rem] max-md:rounded-3xl bg-[url(/images/2.webp)] bg-cover bg-bottom shadow-xl group-hover:shadow-2xl"></div>
          </div>
          <div className="group relative h-80 w-full -translate-y-3 rotate-3 scale-110 transition-all hover:z-10 hover:scale-[1.15] max-lg:h-60 max-md:h-52 max-sm:h-28">
            <div className="h-full w-full rounded-[2.5rem] max-md:rounded-3xl bg-[url(/images/3.webp)] bg-cover bg-center shadow-xl group-hover:shadow-2xl"></div>
          </div>
          <div className="group relative h-80 w-full translate-y-3 -rotate-3 scale-110 transition-all hover:z-10 hover:scale-[1.15] max-lg:h-60 max-md:h-52 max-sm:h-28">
            <div className="h-full w-full rounded-[2.5rem] max-md:rounded-3xl bg-[url(/images/4.webp)] bg-cover bg-top shadow-xl group-hover:shadow-2xl"></div>
          </div>
        </div>
      </div>

      <div
        className={`${
          contact ? "md:hidden" : "pointer-events-none scale-90 opacity-0"
        } fixed left-0 top-0 z-50 h-full w-full bg-[#222222]/50 p-4 py-12 backdrop-blur transition-all`}
      >
        <div>
          <div>
            <h1 className="text-center text-2xl font-bold tracking-wider text-white">
              {t("modal_title")}
            </h1>
            <p className="text-center text-lg tracking-wider text-white">
              {t("modal_subtitle")}
            </p>
          </div>
          <div
            className={"group absolute right-5 top-5 scale-110"}
            onClick={() => {
              setContact(false);
            }}
          >
            <NavStar className={"rotate-45 scale-150"} />
          </div>
          <form
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-5 py-10"
          >
            <div className="grid w-full grid-cols-2 gap-5">
              <input
                type="text"
                name="full_name"
                minLength={3}
                placeholder={t("nameInput")}
                value={formData.full_name}
                onChange={handleChange}
                className="rounded-2xl border border-[#828282] bg-[#4e4e4e] px-5 py-3 text-white shadow-inner placeholder:text-[#717171]"
                required
              />
              <div className="relative">
                <span className="country-code absolute top-[50%] translate-y-[-50%] left-5 text-white">
                  +998
                </span>
                <input
                  type="tel"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handlePhoneNumberChange}
                  placeholder="XX XXX XX XX"
                  maxLength={12}
                  className="rounded-2xl border border-[#828282] ps-[60px] bg-[#4e4e4e] px-5 py-3 text-white shadow-inner placeholder:text-[#717171] w-full"
                  required
                />
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <div>
                <div
                  className={`${
                    selectErr
                      ? "border-red-600 shadow-lg shadow-red-600"
                      : "border-[#828282] shadow-inner"
                  } relative w-full cursor-pointer rounded-2xl border bg-[#4e4e4e] px-5 py-3 text-[#717171]`}
                  onClick={() => setServiceSellect(!serviceSellect)}
                >
                  <div
                    className={`pointer-events-none flex select-none items-center justify-between transition-all`}
                  >
                    <span className={`${!service ? "" : "opacity-0"}`}>
                      {t("selectPlaceholder")}
                    </span>
                    <OptionArrow
                      className={`${
                        serviceSellect ? "rotate-180" : ""
                      } transition-all duration-300`}
                    />
                  </div>
                  <div
                    className={`${
                      service === ""
                        ? "pointer-events-none opacity-0 text-[#828282]"
                        : ""
                    } absolute left-0 top-0 flex h-full w-full items-center px-5 py-3 text-white transition-all`}
                  >
                    <span className={`${!service && "text-[#828282]"}`}>
                      {service && service?.[`title_${[locale]}`]}
                    </span>
                  </div>
                  <div
                    className={`${
                      serviceSellect
                        ? ""
                        : "pointer-events-none translate-y-2 scale-95 opacity-0"
                    } absolute left-0 top-full w-full max-h-52 overflow-y-auto translate-y-2 rounded-l-2xl border border-[#828282] bg-[#4e4e4e] px-5 py-3 text-white shadow-inner transition-all`}
                  >
                    <ul className="flex select-none flex-col gap-2">
                      {services?.map((ser, i) => (
                        <li key={i}>
                          <div
                            className="w-full text-left transition-all hover:text-primary"
                            onClick={() => handleServiceSelect(ser)}
                          >
                            {ser[`title_${locale}`]}{" "}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <textarea
                value={formData.message}
                name="message"
                placeholder={t("textarea")}
                onChange={handleChange}
                className="h-52 w-full resize-none rounded-2xl border border-[#828282] bg-[#4e4e4e] px-5 py-3 text-white shadow-inner placeholder:text-[#717171]"
                required
              ></textarea>
            </div>

            <button
              style={{
                boxShadow: "inset -4px -6px 0px 0px rgba(0, 0, 0, 0.25)",
              }}
              className={`group relative mt-5 self-center justify-self-center rounded-3xl bg-primary px-10 py-4 text-xl transition-all hover:scale-105 ${
                isDone || isSending
                  ? "pointer-events-none select-none opacity-90"
                  : " "
              }`}
              onClick={() => {
                setContact(true);
              }}
            >
              <div
                className={
                  "absolute left-0 top-0 scale-150 transition-all group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:-rotate-12 group-hover:scale-[1.75]"
                }
              >
                <NavStar />
              </div>
              <h1 className="font-bold">
                {isSending ? (
                  <>
                    <Uploading />
                  </>
                ) : isDone ? (
                  <>
                    <Done />
                  </>
                ) : (
                  t("form_send")
                )}
              </h1>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HomePageHero;
