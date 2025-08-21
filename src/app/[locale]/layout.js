import i18nConfig from "@/srci18nConfig";
import { dir } from "i18next";
import "@/srcstyles/font.css";
import "@/srcstyles/globals.css";
import Loader from "@/srccomponents/Ui/Loader";

export const metadata = {
  title: "Saidoff",
  description:
    "Saidoff - SIZNING BIZNESINGIZNI RIVOJLANTIRISH UCHUN MUKAMMAL 'IT' YECHIMLAR!. Web-sayt, internet-magazin, dasturlash, sayt, mobil ilovalar, innovatsiya, sayt yaratish, telegram bot yaratish, CRM, ichki boshqaruv tizim, biznesingiz uchun IT xizmatlari ",
};

export function generateStaticParams() {
  return i18nConfig.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await Promise.resolve(params);

  return (
    <html lang={locale} dir={dir(locale)}>
      <body>
        <Loader />
        {children}
      </body>
    </html>
  );
}
