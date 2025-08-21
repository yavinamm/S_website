import React from "react";
import initTranslations from "@/srcapp/i18n";
import ServicesMain from "@/srccomponents/container/services/ServicesMain";
import TranslationsProvider from "@/srccomponents/TranslationsProvider";
import Header from "@/srccomponents/Header";
import Footer from "@/srccomponents/Footer";
import SuspenseExtraNavbar from "@/srccomponents/Ui/ExtraNavbar";
import MoveToTop from "@/srccomponents/Ui/MoveToTop";

const i18namespaces = ["common"];

export default async function ServiceInner({ params }) {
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
        <ServicesMain />
      </main>
      <MoveToTop />
      <Footer />
    </TranslationsProvider>
  );
}
