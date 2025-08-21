"use client";

import React from "react";
import Image from "next/image";
import Logo from "../../public/icons/logo.svg";
import {
  Facebook,
  InstagramFill,
  Linkedin,
  Telegram,
} from "../../public/icons/icons";
import Link from "next/link";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language;

  return (
    <footer className="overflow-hidden bg-black py-6 text-white relative">
      <div className="container mx-auto px-4">
        <div className="mb-10 mt-10 flex items-center justify-center gap-20 space-x-6 max-sm:gap-2">
          <Link
            href="https://www.facebook.com/profile.php?id=61557517139222"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-all hover:text-primary"
            title="Facebook Profile"
          >
            <Facebook className={"scale-150"} />
          </Link>
          <Link
            href="https://www.instagram.com/saidoffgroup/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-all hover:text-primary"
            title="Instagram Profile"
          >
            <InstagramFill className={"scale-[1.4]"} />
          </Link>
          <Link
            href="https://www.linkedin.com/company/saidoff-group/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-all hover:text-primary"
            title="LinkedIn Profile"
          >
            <Linkedin className={"scale-150"} />
          </Link>
          <Link
            href="tg://resolve?domain=saidoffacademy"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-all hover:text-primary"
            title="Telegram Profile"
          >
            <Telegram className={"scale-150"} />
          </Link>
        </div>
        <div className="mb-20 mt-16 flex justify-center gap-10 font-sans text-xl max-sm:flex-col max-sm:text-center">
          <Link
            href="/"
            className="hover:text-[#ffcc33] group footer-link w-fit mx-auto sm:m-0"
          >
            <div className="transition-all before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-0 before:rounded before:bg-primary before:transition-all before:duration-300 hover:before:left-auto hover:before:right-0 hover:before:w-full group-hover:scale-110">
              {
                <p className="hover:text-primary cursor-pointer footer-link font-medium">
                  {t("header_home")}
                </p>
              }
            </div>
          </Link>
          <Link
            href={`/about`}
            className="hover:text-[#ffcc33] group footer-link w-fit mx-auto sm:m-0"
          >
            <div className="transition-all before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-0 before:rounded before:bg-primary before:transition-all before:duration-300 hover:before:left-auto hover:before:right-0 hover:before:w-full group-hover:scale-110">
              {
                <p className="hover:text-primary cursor-pointer footer-link font-medium">
                  {t("header_about")}
                </p>
              }
            </div>
          </Link>
          <Link
            href={`/services`}
            className={`group relative transition-all w-fit mx-auto sm:m-0`}
          >
            <div className="transition-all before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-0 before:rounded before:bg-primary before:transition-all before:duration-300 hover:before:left-auto hover:before:right-0 hover:before:w-full group-hover:scale-110">
              {
                <p className="hover:text-primary cursor-pointer footer-link font-medium">
                  {t("header_services")}
                </p>
              }
            </div>
          </Link>
          <Link
            href={`/portfolio`}
            className="hover:text-[#ffcc33] group footer-link w-fit mx-auto sm:m-0"
          >
            <div className="transition-all before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-0 before:rounded before:bg-primary before:transition-all before:duration-300 hover:before:left-auto hover:before:right-0 hover:before:w-full group-hover:scale-110">
              {
                <p className="hover:text-primary cursor-pointer footer-link font-medium">
                  {locale === "ru" ? "Портфолио" : "Portfolio"}
                </p>
              }
            </div>
          </Link>
        </div>

        {/* Contact Section */}
        <div className="flex flex-col items-center gap-8 max-sm:gap-2 contactsFooter">
          <h1 className="font-normal text-3xl max-sm:text-lg">
            {t("footer_contact_title")}
          </h1>
          <a
            href="tel:+998951810330"
            className="text-5xl font-regular max-sm:text-xl"
          >
            +998 95 181 0330
          </a>
          <a
            href="mailto:saidoffgroup@gmail.com"
            className="font-regular text-3xl max-sm:text-lg"
          >
            saidoffgroup@gmail.com
          </a>
        </div>
      </div>

      <div className="mt-10 text-center text-sm text-gray-200">
        <p className="monument-l text-xs">
          &copy; {new Date().getFullYear()} {t("footer_copywright")}
        </p>
        <div className="mt-10 px-10 flex items-center justify-center">
          <Image
            className="flex items-center justify-center"
            src={Logo}
            width={1700}
            height={100}
            alt="Logo"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
