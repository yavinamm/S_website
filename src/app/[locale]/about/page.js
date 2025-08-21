import React from "react";
import initTranslations from "@/srcapp/i18n";
import TranslationsProvider from "@/srccomponents/TranslationsProvider";
import Footer from "@/srccomponents/Footer";
import SuspenseExtraNavbar from "@/srccomponents/Ui/ExtraNavbar";
import Header from "@/srccomponents/Header";
import AboutUsCertificate from "@/srccomponents/container/about/AboutUsCertificate";
import HomePageTeam from "@/srccomponents/container/home/HomePageTeam";
import OverviewGoals from "@/srccomponents/container/about/OverviewGoals";
import Faq from "@/srccomponents/container/home/Faq";
import AboutHero from "@/srccomponents/container/about/AboutHero";
import MoveToTop from "@/srccomponents/Ui/MoveToTop";

const i18namespaces = ["common"];

export default async function About({ params }) {
  const { locale } = await Promise.resolve(params);
  const { resources } = await initTranslations(locale, i18namespaces);

  return (
    <TranslationsProvider
      resources={resources}
      locale={locale}
      namespaces={i18namespaces}
    >
      <SuspenseExtraNavbar />
      <Header />
      <main>
        <AboutHero />
        {/* <AboutUsCertificate /> */}
        <HomePageTeam />
        <OverviewGoals />
        <Faq />
      </main>
      <MoveToTop />
      <Footer />
    </TranslationsProvider>
  );
}
