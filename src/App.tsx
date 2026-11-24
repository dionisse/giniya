import { LanguageProvider } from '@/i18n/LanguageContext';
import Header from '@/components/giniya/Header';
import AboutUs from '@/components/giniya/AboutUs';
import Campaigns from '@/components/giniya/Campaigns';
import ImpactStatistics from '@/components/giniya/ImpactStatistics';
import Testimonials from '@/components/giniya/Testimonials';
import Joinus from '@/components/giniya/Joinus';
import Donation from '@/components/giniya/Donation';
import CTA from '@/components/giniya/CTA';
import Footer from '@/components/giniya/Footer';

function App() {
  return (
    <LanguageProvider>
      <main className="bg-[#F9F4EC]">
        <Header />
        <AboutUs />
        <Campaigns />
        <ImpactStatistics />
        <Testimonials />
        <Joinus />
        <Donation />
        <CTA />
        <Footer />
      </main>
    </LanguageProvider>
  );
}

export default App;
