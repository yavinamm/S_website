"use client";

import React, { useEffect, useState } from "react";
import { GetData } from "@/srcservice";
import axios from "axios";
import Image from "next/image";
import {
  Done,
  NavStar,
  OptionArrow,
  Uploading,
} from "../../../../public/icons/icons";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";

const ServiceHero = () => {
  const pathname = usePathname();
  const sp = pathname.split("=")[1];

  const [services, setServices] = useState([]);
  const [mode, setMode] = useState(0);
  const [data, setData] = useState({});
  const [serviceTitle, setServiceTitle] = useState();
  const [contact, setContact] = useState(false);
  const [service, setService] = useState("");
  const [isSending, setSend] = useState(false);
  const [isDone, setDone] = useState(false);
  const [serviceSellect, setServiceSellect] = useState(false);
  const [selectErr, setSelectErr] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    phone_number: "",
    services: null,
    message: "",
  });

  const { t, i18n } = useTranslation();
  const locale = i18n.language;

  useEffect(() => {
    if (contact) {
      document.body.style.overflowY = "hidden";
    } else {
      document.body.style.overflowY = "auto";
    }
  }, [contact]);

  const handleServiceSelect = (ser) => {
    setService(ser?.[`title_${locale}`] || "");
    setFormData((prevFormData) => ({
      ...prevFormData,
      services: ser?.id || null,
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
        services: "",
        message: "",
      });
      setService("");
    } catch (error) {
      console.error("Error sending data:", error);
    } finally {
      setFormData({
        full_name: "",
        phone_number: "",
        services: "",
        message: "",
      });
      setService("");
      setSend(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [sp]);

  const fetchData = async () => {
    setData(await GetData(`services/${sp}`));
    setServiceTitle(await GetData(`services/${sp}`));
    setServices(await GetData(`services`));
  };

  useEffect(() => {
    if (serviceTitle) {
      setService(serviceTitle[`title_${locale}`] || "");
      setFormData((prevFormData) => ({
        ...prevFormData,
        services: serviceTitle?.id || null,
      }));
    }
  }, [serviceTitle, sp, locale]);

  return (
    <section className="serviceInnter_hero">
      <div className="relative overflow-x-hidden pb-32 bg-[#222222] h-[650px] max-md:h-[460px] ">
        <div className="absolute top-0 left-0 w-full h-full pt-[320px] pb-0 max-md:pt-40 overflow-hidden">
          <div className="container mx-auto px-6 lg:px-20 flex flex-col">
            {!serviceTitle ? (
              <span className="loader"></span>
            ) : (
              <div className="grid grid-cols-2 max-lg:grid-cols-1 max-md:text-center max-xl:items-center relative gap-2 max-lg:gap-10">
                <div className="flex flex-col justify-center items-center">
                  <h1 className="relative text-[68px] font-extrabold uppercase max-lg:text-center -tracking-wide text-white max-2xl:text-[42px]">
                    {serviceTitle?.[`title_${locale}`]}{" "}
                  </h1>
                </div>

                <div className={"flex justify-center items-center"}>
                  <button
                    className="group relative z-10 overflow-hidden rounded-[100px] border border-[#222222] bg-primary duration-1000 hover:border-primary hover:shadow-xl hover:shadow-primary"
                    onMouseLeave={() => {
                      setMode(mode == 3 ? 0 : mode + 1);
                    }}
                    onClick={() => {
                      setService(data[`title_${locale}`]);
                      setContact(true);
                    }}
                  >
                    <h1 className="relative z-10 px-16 max-lg:px-8 max-lg:text-xl py-4 text-2xl font-extrabold duration-300 group-hover:text-primary">
                      {locale == "uz"
                        ? "Buyurtma berish"
                        : locale == "ru"
                        ? "Заказать сейчас"
                        : "Order now"}
                    </h1>
                    {mode == 0 ? (
                      <div
                        className={`absolute right-0 top-0 h-full w-0 scale-105 bg-[#222222] transition-all duration-500 group-hover:left-0 group-hover:right-auto group-hover:w-full`}
                      ></div>
                    ) : mode == 1 ? (
                      <div
                        className={`absolute top-0 h-0 w-full scale-105 bg-[#222222] transition-all duration-500 group-hover:bottom-0 group-hover:top-auto group-hover:h-full`}
                      ></div>
                    ) : mode == 2 ? (
                      <div
                        className={`absolute left-0 top-0 h-full w-0 scale-105 bg-[#222222] transition-all duration-500 group-hover:left-auto group-hover:right-0 group-hover:w-full`}
                      ></div>
                    ) : (
                      <div
                        className={`absolute bottom-0 h-0 w-full scale-105 bg-[#222222] transition-all duration-500 group-hover:bottom-auto group-hover:top-0 group-hover:h-full`}
                      ></div>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="w-full overflow-hidden">
        <Image
          src={"/images/Header/Header.svg"}
          width={999}
          height={999}
          alt="bottom"
          className="h-32 w-full -translate-y-3 scale-110 object-cover object-bottom"
        />
      </div>

      {/* Form */}
      <div
        className={`${
          contact ? "max-md:hidden" : "pointer-events-none opacity-0"
        } fixed left-0 top-0 z-[46] flex h-full w-full items-center justify-center transition-all`}
      >
        <div
          className="absolute left-0 top-0 h-full w-full bg-black/50 backdrop-blur-md"
          onClick={() => {
            setContact(false);
          }}
        />
        <div
          className={`${
            contact ? "" : "scale-90"
          } relative border-[#646464] bg-[#222222] px-14 py-8 transition-all max-md:fixed max-md:left-0 max-md:top-0 max-md:h-full max-md:w-full max-md:bg-[#222222]/50 md:rounded-[40px] md:border md:shadow-xl`}
        >
          <div>
            <div className="flex items-center justify-center gap-60">
              <div>
                <h1 className="text-2xl font-bold tracking-wider text-white">
                  {t("modal_title")}
                </h1>
                <p className="text-lg tracking-wider text-white">
                  {t("modal_subtitle")}
                </p>
              </div>
              <div
                className={
                  "group relative cursor-pointer transition-all hover:scale-125"
                }
                onClick={() => {
                  setContact(false);
                }}
              >
                <NavStar className={"rotate-45 scale-150 transition-all"} />
                <NavStar
                  className={
                    "absolute left-0 top-0 rotate-45 scale-[1.3] opacity-50 transition-all group-hover:rotate-[15deg]"
                  }
                />
              </div>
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
                      <span
                        className={`${
                          service == undefined || service == ""
                            ? ""
                            : "opacity-0"
                        }`}
                      >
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
                      <span
                        className={`${
                          service === undefined ||
                          (service == "" && "text-[#828282]")
                        }`}
                      >
                        {service !== undefined
                          ? service
                          : service?.[`title_${[locale]}`]}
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
                        {services?.results?.map((ser, i) => (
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

      {/* Form mobile */}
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
                    <span
                      className={`${service === undefined ? "" : "opacity-0"}`}
                    >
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
                    <span
                      className={`${service === undefined && "text-[#828282]"}`}
                    >
                      {service !== undefined
                        ? service
                        : service?.[`title_${[locale]}`]}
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
                      {services?.results?.map((ser, i) => (
                        <li key={i}>
                          <div
                            className="w-full text-left transition-all hover:text-primary"
                            onClick={() => handleServiceSelect(ser)}
                          >
                            {ser[`title_${locale}`] || "Unnamed Service"}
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
    </section>
  );
};

export default ServiceHero;
