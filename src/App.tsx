import { LanguageProvider } from '@/i18n/LanguageContext';
import Header from '@/components/giniya/Header';
import AboutUs from '@/components/giniya/AboutUs';
import Campaigns from '@/components/giniya/Campaigns';

function App() {
  return (
    <LanguageProvider>
      <main className="bg-[#F9F4EC]">
        <Header />
        <AboutUs />
        <Campaigns />
      </main>
    </LanguageProvider>
  );
}

export default App;
