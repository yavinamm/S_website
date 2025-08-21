import React from "react";
import Faq from "@/srccomponents/container/home/Faq";
import initTranslations from "@/srcapp/i18n";
import TranslationsProvider from "@/srccomponents/TranslationsProvider";
import SuspenseExtraNavbar from "@/srccomponents/Ui/ExtraNavbar";
import Header from "@/srccomponents/Header";
import ServiceHero from "@/srccomponents/container/serviceInner/ServiceHero";
import ServiceMain from "@/srccomponents/container/serviceInner/ServiceMain";
import Footer from "@/srccomponents/Footer";
import MoveToTop from "@/srccomponents/Ui/MoveToTop";

const i18namespaces = ["common"];

export default async function Services({ params }) {
  const { locale } = await Promise.resolve(params);
  const { resources } = await initTranslations(locale, i18namespaces);

  return (
    <TranslationsProvider
      resources={resources}
      locale={locale}
      namespaces={i18namespaces}
    >
      <SuspenseExtraNavbar/>
      <Header />
      <main>
        <ServiceHero />
        <ServiceMain />
        <Faq />
      </main>
      <MoveToTop />
      <Footer/>
    </TranslationsProvider>
  );
}
