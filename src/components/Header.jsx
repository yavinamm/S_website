"use client";

import { usePathname } from "next/navigation";
import {
  Done,
  Lang,
  Menu,
  NavStar,
  OptionArrow,
  Uploading,
} from "../../public/icons/icons";
import React, { useEffect, useState } from "react";
import ServicesSelect from "./Ui/ServiceSelect";
import axios from "axios";
import { GetData } from "@/srcservice";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";

const Header = () => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language;
  const [contact, setContact] = useState(false);
  const [menu, setMenu] = useState(false);
  const [menuLang, setMenuLang] = useState(false);
  const [serviceSelect, setServiceSelect] = useState(false);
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
  const [data, setData] = useState([]);
  const pathname = usePathname();
  const sp = pathname.split("=")[1];
  const router = useRouter();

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

  const closeServiceSelect = () => {
    setServiceSelect(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const fetchedData = await GetData("service-type");
    const getServices = await GetData("services");
    setData(fetchedData);
    setServices(getServices.results);
  };

  const handleLanguageChange = (newLocale) => {
    if (locale === newLocale) return;

    const days = 30;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = date.toUTCString();
    document.cookie = `NEXT_LOCALE=${newLocale};expires=${expires};path=/`;

    const currentPath = pathname;
    if (!locale) {
      console.error("Locale is undefined");
      return;
    }

    let localizedPath;
    const pathParts = currentPath.split("/").filter(Boolean);
    if (pathParts[0] === locale) {
      pathParts[0] = newLocale;
      localizedPath = `/${pathParts.join("/")}`;
    } else {
      localizedPath = `/${newLocale}${currentPath}`;
    }

    router.push(localizedPath);
    router.refresh();
    setMenuLang(false);
  };

  useEffect(() => {
    document.body.style.overflowY = menu ? "hidden" : "auto";
    return () => {
      document.body.style.overflowY = "auto";
    };
  }, [menu]);

  return (
    <div>
      <header className="absolute z-[40] w-full">
        <div className="container mx-auto flex w-full items-center px-5 justify-between pb-5 pt-28 max-lg:pt-8 lg:px-5">
          <div className="lg:hidden">
            <button
              className="rounded-2xl bg-primary p-2"
              onClick={() => setMenu((prev) => !prev)}
            >
              <Menu />
            </button>
          </div>
          <div>
            <Link href={"/"}>
              <h2 className="text-[40px] leading-[1] text-end text-white transition-all hover:scale-105 max-lg:text-2xl lg:font-bold">
                Saidoff <br />
                <span className="mr-[-40px]">Group</span>
              </h2>
            </Link>
          </div>
          <div className="max-lg:hidden">
            <ul className="flex items-center justify-center gap-16 text-white max-xl:gap-12">
              <li className="">
                <Link
                  href={"/"}
                  className={`group relative text-base transition-all ${
                    pathname == `/${locale}` ? "font-extrabold" : ""
                  }`}
                >
                  <div className="transition-all before:absolute before:bottom-0 before:right-0 before:h-[2px] before:w-0 before:rounded before:bg-white before:transition-all before:duration-300 hover:before:left-0 hover:before:right-auto hover:before:w-full group-hover:scale-110">
                    <NavStar
                      className={`absolute -left-7 transition-all ${
                        pathname == `/${locale}`
                          ? "scale-95"
                          : "scale-75 opacity-0 group-hover:rotate-45 group-hover:opacity-70"
                      }`}
                    />
                    {pathname == `${locale}` ? (
                      <h2>{t("header_home")}</h2>
                    ) : (
                      <p>{t("header_home")}</p>
                    )}
                  </div>
                </Link>
              </li>
              <li className="">
                <Link
                  href={`/about`}
                  className={`group relative text-base transition-all ${
                    pathname == "/about" ? "font-bold" : ""
                  }`}
                >
                  <div className="transition-all before:absolute before:bottom-0 before:right-0 before:h-[2px] before:w-0 before:rounded before:bg-white before:transition-all before:duration-300 hover:before:left-0 hover:before:right-auto hover:before:w-full group-hover:scale-110">
                    <NavStar
                      className={`absolute -left-7 transition-all ${
                        pathname == `/${locale}/about`
                          ? "scale-95"
                          : "scale-75 opacity-0 group-hover:rotate-45 group-hover:opacity-70"
                      }`}
                    />
                    {pathname == `/${locale}/about` ? (
                      <h2>{t("header_about")}</h2>
                    ) : (
                      <p>{t("header_about")}</p>
                    )}
                  </div>
                </Link>
              </li>
              <li
                className="relative h-[30px] mt-[6px]"
                onMouseOver={() => setServiceSelect(true)}
                onMouseLeave={closeServiceSelect}
                onTouchStart={() => setServiceSelect(true)}
              >
                <Link
                  href={`/services`}
                  className={`group relative text-base transition-all h-[30px] ${
                    pathname == `/${locale}/services` ||
                    pathname == `/${locale}/services_service=${sp}`
                      ? "font-bold"
                      : ""
                  }`}
                >
                  <div className="transition-all before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-0 before:rounded before:bg-white before:transition-all before:duration-300 hover:before:left-auto hover:before:right-0 hover:before:w-full group-hover:scale-110">
                    <NavStar
                      className={`absolute -left-7 transition-all ${
                        pathname == `/${locale}/services` ||
                        pathname == `/${locale}/services_service=${sp}`
                          ? "scale-95"
                          : "scale-75 opacity-0 group-hover:rotate-45 group-hover:opacity-70"
                      }`}
                    />
                    {pathname == `/${locale}/services` ||
                    pathname == `/${locale}/services_service=${sp}` ? (
                      <h2>{t("header_services")}</h2>
                    ) : (
                      <p>{t("header_services")}</p>
                    )}
                  </div>
                </Link>
                {serviceSelect && (
                  <ServicesSelect
                    hide={closeServiceSelect}
                    data={data?.results}
                  />
                )}
              </li>
              <li className="">
                <Link
                  href={`/portfolio`}
                  className={`group relative text-base transition-all ${
                    pathname == `/${locale}/portfolio` ? "font-bold" : ""
                  }`}
                >
                  <div className="transition-all before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-0 before:rounded before:bg-white before:transition-all before:duration-300 hover:before:left-auto hover:before:right-0 hover:before:w-full group-hover:scale-110">
                    <NavStar
                      className={`absolute -left-7 transition-all ${
                        pathname == `/${locale}/portfolio`
                          ? "scale-95"
                          : "scale-75 opacity-0 group-hover:rotate-45 group-hover:opacity-70"
                      }`}
                    />
                    {pathname == `/${locale}/portfolio` ? (
                      <h2>{locale === "ru" ? " Портфолио" : "Portfolio"}</h2>
                    ) : (
                      <p>{locale === "ru" ? " Портфолио" : "Portfolio"}</p>
                    )}
                  </div>
                </Link>
              </li>
            </ul>
          </div>
          <div className="max-lg:hidden">
            <button
              style={{
                boxShadow: "inset -4px -6px 0px 0px rgba(0, 0, 0, 0.25)",
              }}
              className={`group relative rounded-3xl bg-primary px-10 py-4 text-xl transition-all hover:scale-105 max-lg:px-5 max-lg:py-3 max-lg:text-base`}
              onClick={() => {
                setContact(true), (document.body.style.overflowY = "hidden");
              }}
            >
              <div
                className={
                  "absolute left-0 top-0 scale-150 transition-all group-hover:-translate-x-1 font-bold group-hover:-translate-y-1 group-hover:-rotate-12 group-hover:scale-[1.75] max-lg:-left-1 max-lg:-top-1 max-lg:scale-125"
                }
              >
                <NavStar />
              </div>
              <h3 className="font-bold">{t("header_contact")}</h3>
            </button>
          </div>
          <div
            className="relative lg:hidden"
            onMouseLeave={() => setMenuLang(false)}
          >
            <button
              className={`rounded-2xl bg-primary p-3 ${
                menuLang ? "scale-0" : "scale-100"
              } duration-300`}
              onClick={() => {
                setMenuLang(true);
              }}
            >
              <Lang />
            </button>
            <div
              className={`${
                menuLang
                  ? "h-fit opacity-100 scale-100"
                  : "h-0 w-0 overflow-hidden opacity-0 scale-0"
              } absolute right-[50%] translate-x-[50%] top-0 flex flex-col h-14 items-center justify-center rounded-xl bg-primary p-2 px-2 backdrop-blur transition-all duration-300`}
            >
              {/* Узбекский */}
              <button
                onClick={() => handleLanguageChange("uz")}
                className={`relative px-2 py-3 text-xl transition-all max-xl:text-base ${
                  locale === "uz"
                    ? "monument-b rounded-xl bg-black text-white"
                    : "monument-l"
                }`}
              >
                Uz
              </button>

              {/* Русский */}
              <button
                onClick={() => handleLanguageChange("ru")}
                className={`relative px-2 py-3 text-xl transition-all max-xl:text-base ${
                  locale === "ru"
                    ? "monument-b rounded-xl bg-black text-white"
                    : "monument-l"
                }`}
              >
                Ru
              </button>

              {/* Английский */}
              <button
                onClick={() => handleLanguageChange("en")}
                className={`relative px-2 py-3 text-xl transition-all max-xl:text-base ${
                  locale === "en"
                    ? "monument-b rounded-xl bg-black text-white"
                    : "monument-l"
                }`}
              >
                En
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`${
          contact ? "max-md:hidden" : "pointer-events-none opacity-0"
        } fixed left-0 top-0 z-[46] flex h-full w-full items-center justify-center transition-all`}
      >
        <div
          className="absolute left-0 top-0 h-full w-full bg-black/50 backdrop-blur-md"
          onClick={() => {
            setContact(false), (document.body.style.overflowY = "auto");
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
                  setContact(false), (document.body.style.overflowY = "auto");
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
                      <span className={`${!service ? "text-[#828282]" : ""}`}>
                        {service && service[`title_${locale}`]}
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
                className={`group relative h-[72px] mt-5 self-center justify-self-center rounded-3xl bg-primary px-10 py-4 text-xl transition-all hover:scale-105 ${
                  isDone || isSending
                    ? "pointer-events-none select-none opacity-90"
                    : " "
                }`}
                onClick={() => {
                  setContact(true), (document.body.style.overflowY = "hidden");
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
      <div
        className={`${
          menu ? "" : "pointer-events-none scale-110 opacity-0"
        } fixed left-0 top-0 z-[39] flex h-full w-full items-center justify-center bg-black/50 backdrop-blur transition-all lg:hidden`}
      >
        <ul className="flex flex-col items-center justify-center gap-16 text-white">
          <li className="">
            <Link
              href={"/"}
              className={`group relative flex items-center justify-center text-3xl transition-all ${
                pathname == `/${locale}` ? "font-extrabold" : ""
              }`}
            >
              <div className="flex items-center justify-center gap-2 transition-all group-hover:scale-110">
                <NavStar
                  className={`absolute -left-10 transition-all ${
                    pathname == `/${locale}`
                      ? "scale-125"
                      : "scale-75 opacity-0 group-hover:rotate-45 group-hover:opacity-70"
                  }`}
                />
                {pathname == `/${locale}` ? (
                  <h2>{t("header_home")}</h2>
                ) : (
                  <p>{t("header_home")}</p>
                )}
              </div>
            </Link>
          </li>
          <li className="">
            <Link
              href={`/about`}
              className={`group relative flex items-center justify-center text-3xl transition-all ${
                pathname == `/${locale}/about` ? "font-bold" : ""
              }`}
            >
              <div className="flex items-center justify-center gap-2 transition-all group-hover:scale-110">
                <NavStar
                  className={`absolute -left-10 transition-all ${
                    pathname == `/${locale}/about`
                      ? "scale-125"
                      : "scale-75 opacity-0 group-hover:rotate-45 group-hover:opacity-70"
                  }`}
                />
                {pathname == `/${locale}/about` ? (
                  <h2>{t("header_about")}</h2>
                ) : (
                  <p>{t("header_about")}</p>
                )}
              </div>
            </Link>
          </li>
          <li className="">
            <Link
              href={"/services"}
              className={`group relative flex items-center justify-center text-3xl transition-all ${
                pathname == `/${locale}/services` ||
                pathname == `/${locale}/services`
                  ? "font-bold"
                  : ""
              }`}
            >
              <div className="flex items-center justify-center gap-2 transition-all group-hover:scale-110">
                <NavStar
                  className={`absolute -left-10 transition-all ${
                    pathname == `/${locale}/services`
                      ? "scale-125"
                      : "scale-75 opacity-0 group-hover:rotate-45 group-hover:opacity-70"
                  }`}
                />
                {pathname == `/${locale}/services` ? (
                  <h2>{t("header_services")}</h2>
                ) : (
                  <p>{t("header_services")}</p>
                )}
              </div>
            </Link>
          </li>
          <li className="">
            <Link
              href={"/portfolio"}
              className={`group relative flex items-center justify-center text-3xl transition-all ${
                pathname == `/${locale}/portfolio` ? "font-bold" : ""
              }`}
            >
              <div className="flex items-center justify-center gap-2 transition-all group-hover:scale-110">
                <NavStar
                  className={`absolute -left-10 transition-all ${
                    pathname == `/${locale}/portfolio`
                      ? "scale-125"
                      : "scale-75 opacity-0 group-hover:rotate-45 group-hover:opacity-70"
                  }`}
                />
                {pathname == `/${locale}/portfolio` ? (
                  <h2>{locale === "ru" ? "Портфолио" : "Portfolio"}</h2>
                ) : (
                  <p>{locale === "ru" ? "Портфолио" : "Portfolio"}</p>
                )}
              </div>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
