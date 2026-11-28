import React, { useEffect } from 'react';
import { LearningProvider, useLearning } from './context/LearningContext';
import { Layout } from './components/Layout';
import { RoleSelectorScreen } from './components/RoleSelectorScreen';
import { BerandaPage } from './pages/BerandaPage';
import { PengenalanPage } from './pages/PengenalanPage';
import { CpTpPage } from './pages/CpTpPage';
import { Misi1DekatkanPage } from './pages/Misi1DekatkanPage';
import { Misi2HubungkanPage } from './pages/Misi2HubungkanPage';
import { Misi3EksplorasiPage } from './pages/Misi3EksplorasiPage';
import { Misi4TukarGagasanPage } from './pages/Misi4TukarGagasanPage';
import { Misi5IkatKonsepPage } from './pages/Misi5IkatKonsepPage';
import { Misi6KaryakuPage } from './pages/Misi6KaryakuPage';
import { MateriPage } from './pages/MateriPage';
import { AktivitasPage } from './pages/AktivitasPage';
import { EvaluasiPage } from './pages/EvaluasiPage';
import { GuruDashboardPage } from './pages/GuruDashboardPage';
import { PengembangPage } from './pages/PengembangPage';
import { isAnyLearningMediaPlaying, playButtonClickSound } from './utils/soundEffects';

const GlobalSoundEffects: React.FC = () => {
  const { soundEnabled } = useLearning();

  useEffect(() => {
    if (!soundEnabled) return;

    const shouldPlayForTarget = (target: EventTarget | null): 'primary' | 'soft' | null => {
      if (!(target instanceof Element)) return null;
      const interactive = target.closest('button, [role="button"], a');
      if (!interactive) return null;
      if (interactive.getAttribute('data-no-sfx') === 'true') return null;
      if (
        interactive instanceof HTMLButtonElement &&
        interactive.disabled
      ) {
        return null;
      }
      if (interactive.getAttribute('aria-disabled') === 'true') return null;

      // Never disrupt active learning video/audio playback
      if (isAnyLearningMediaPlaying()) return null;

      const classList = interactive.className || '';
      const isPrimary =
        interactive.getAttribute('type') === 'submit' ||
        classList.includes('bg-[#3D7A55]') ||
        classList.includes('bg-[#E88D48]');
      return isPrimary ? 'primary' : 'soft';
    };

    const onPointerDown = (e: PointerEvent) => {
      const variant = shouldPlayForTarget(e.target);
      if (variant) {
        playButtonClickSound(variant);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const variant = shouldPlayForTarget(e.target);
      if (variant) {
        playButtonClickSound(variant);
      }
    };

    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, [soundEnabled]);

  return null;
};

const PageRouter: React.FC = () => {
  const { route } = useLearning();

  switch (route) {
    case 'beranda':
      return <BerandaPage />;
    case 'pengenalan':
      return <PengenalanPage />;
    case 'cp-tp':
      return <CpTpPage />;
    case 'misi-1':
      return <Misi1DekatkanPage />;
    case 'misi-2':
      return <Misi2HubungkanPage />;
    case 'misi-3':
      return <Misi3EksplorasiPage />;
    case 'misi-4':
      return <Misi4TukarGagasanPage />;
    case 'misi-5':
      return <Misi5IkatKonsepPage />;
    case 'misi-6':
      return <Misi6KaryakuPage />;
    case 'materi':
      return <MateriPage />;
    case 'aktivitas':
      return <AktivitasPage />;
    case 'evaluasi':
      return <EvaluasiPage />;
    case 'guru':
      return <GuruDashboardPage />;
    case 'pengembang':
      return <PengembangPage />;
    default:
      return <BerandaPage />;
  }
};

const AppShell: React.FC = () => {
  const { userRole } = useLearning();

  if (!userRole) {
    return <RoleSelectorScreen />;
  }

  return (
    <Layout>
      <PageRouter />
    </Layout>
  );
};

export default function App() {
  return (
    <LearningProvider>
      <GlobalSoundEffects />
      <AppShell />
    </LearningProvider>
  );
}
