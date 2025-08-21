import initTranslations from "../i18n";
import TranslationsProvider from "@/srccomponents/TranslationsProvider";
import SuspenseExtraNavbar from "@/srccomponents/Ui/ExtraNavbar";
import Header from "@/srccomponents/Header";
import HomePageHero from "@/srccomponents/container/home/HomePageHero";
import WhyChoose from "@/srccomponents/container/home/WhyChoose";
import HomePageServices from "@/srccomponents/container/home/HomePageServices";
import Partners from "@/srccomponents/container/home/Partners";
import HomePageTeam from "@/srccomponents/container/home/HomePageTeam";
import Faq from "@/srccomponents/container/home/Faq";
import Footer from "@/srccomponents/Footer";
import MoveToTop from "@/srccomponents/Ui/MoveToTop";

const i18namespaces = ["common"];

export default async function HomePage({ params }) {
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
        <HomePageHero />
        <WhyChoose />
        <HomePageServices />
        <Partners />
        <HomePageTeam />
        <Faq />
      </main>
      <MoveToTop />
      <Footer />
    </TranslationsProvider>
  );
}
