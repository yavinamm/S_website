import React from "react";
import Faq from "@/srccomponents/container/home/Faq";
import Comments from "@/srccomponents/container/portfolio/Comments";
import PortfolioHeader from "@/srccomponents/container/portfolio/PortfolioHeader";
import PortfolioProjects from "@/srccomponents/container/portfolio/PortfolioProjects";
import TranslationsProvider from "@/srccomponents/TranslationsProvider";
import initTranslations from "@/srcapp/i18n";
import SuspenseExtraNavbar from "@/srccomponents/Ui/ExtraNavbar";
import Header from "@/srccomponents/Header";
import Footer from "@/srccomponents/Footer";
import MoveToTop from "@/srccomponents/Ui/MoveToTop";

const i18namespaces = ["common"];

export default async function Portfolio({ params }) {
  const { locale } = await Promise.resolve(params);
  const { resources } = await initTranslations(locale, i18namespaces);

  return (
    <TranslationsProvider
      resources={resources}
      locale={locale}
      namespaces={i18namespaces}
    >
      <SuspenseExtraNavbar />
      <Header/>
      <main>
        <PortfolioHeader />
        <PortfolioProjects />
        <Comments />
        <Faq />
      </main>
      <MoveToTop />
      <Footer/>
    </TranslationsProvider>
  );
}
