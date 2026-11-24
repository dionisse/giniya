import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import NgoHeader from '@/components/NgoHeader';
import AboutSection from '@/components/AboutSection';
import MissionSection from '@/components/MissionSection';
import CampaignsSection from '@/components/CampaignsSection';
import ContactsSection from '@/components/ContactsSection';
import ActionModal, { type ModalMode } from '@/components/ActionModal';

function App() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  return (
    <main className="bg-[#F9F4EC]">
      <NgoHeader
        onDonate={() => setModalMode('donate')}
        onVolunteer={() => setModalMode('volunteer')}
      />
      <AboutSection />
      <MissionSection />
      <CampaignsSection onDonate={() => setModalMode('donate')} />
      <ContactsSection />

      <AnimatePresence>
        {modalMode && (
          <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
