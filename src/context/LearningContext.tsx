import React, { createContext, useContext, useEffect, useState } from 'react';
import { LearningState, MissionKey, PageRoute, StudentProfile, UserRole } from '../types';
import { DIGESTIVE_ORGANS } from '../data/curriculumData';

const STORAGE_KEY = 'detektif_isi_piringku_state_v1';
const SOUND_STORAGE_KEY = 'detektif_isi_piringku_sound_v1';

const createInitialOrganNotes = () => {
  const notes: Record<string, { process: string; func: string }> = {};
  DIGESTIVE_ORGANS.forEach((o) => {
    notes[o.id] = { process: '', func: '' };
  });
  return notes;
};

const createInitialObservations = () =>
  Array.from({ length: 5 }, (_, idx) => ({
    id: `obs-${idx + 1}`,
    foodName: '',
    nutrients: '',
    benefits: '',
    plateGroup: '',
  }));

const DEFAULT_STATE: LearningState = {
  completedMissions: {
    d: false,
    h: false,
    e: false,
    t: false,
    i: false,
    k: false,
  },
  misi1: {
    q1: '',
    q2: '',
    q3: '',
    saved: false,
  },
  misi2: {
    selectedHabits: [],
    bekalItems: [],
    bekalReason: '',
    q1: '',
    q2: '',
    q3: '',
    saved: false,
  },
  misi3: {
    lkpd: {
      groupName: '',
      members: '',
      className: '',
      date: new Date().toISOString().slice(0, 10),
      observations: createInitialObservations(),
      organNotes: createInitialOrganNotes(),
      flowChart: {
        makanan: '',
        pencernaan: '',
        penyerapan: '',
        manfaat: '',
      },
      conclusion: '',
      saved: false,
    },
  },
  misi4: {
    q1: '',
    q2: '',
    q3: '',
    findings: '',
    peerIdeas: '',
    feedbackReceived: '',
    revision: '',
    padletUrl: '',
    saved: false,
  },
  misi5: {
    videoUrl: '',
    conclusion: '',
    saved: false,
  },
  misi6: {
    studentOrGroup: '',
    breakfast: { pokok: [], lauk: [], sayur: [], buah: [], air: [] },
    lunch: { pokok: [], lauk: [], sayur: [], buah: [], air: [] },
    dinner: { pokok: [], lauk: [], sayur: [], buah: [], air: [] },
    customFoods: [],
    menuReason: '',
    menuNutrients: '',
    menuBenefits: '',
    posterSaved: false,
    rubric: {
      aspect1: 4,
      aspect2: 4,
      aspect3: 4,
      aspect4: 4,
    },
    galleryWorks: [],
    galleryPadletUrl: '',
    habitReflection: {},
    thinkAnswers: {
      q1: '',
      q2: '',
      q3: '',
      q4: '',
    },
    dhetikReflection: {
      know: '',
      feelMood: '',
      feelText: '',
      tryText: '',
    },
    promiseText: '',
    reflectionSaved: false,
  },
  evaluasi: {
    studentName: '',
    studentClass: '',
    studentAbsen: '',
    answers: {},
    submitted: false,
    score: 0,
  },
  studentProfile: {
    fullName: '',
    className: '',
    absenNumber: '',
  },
  tutorialVideoUrl: '',
  teacherSpreadsheetId: '',
};

interface LearningContextValue {
  userRole: UserRole | null;
  selectRole: (role: UserRole | null) => void;
  completeStudentLogin: (profile: StudentProfile) => void;
  saveStudentProfile: (profile: StudentProfile) => void;
  soundEnabled: boolean;
  toggleSoundEnabled: () => void;
  route: PageRoute;
  targetSection: string | null;
  clearTargetSection: () => void;
  navigateTo: (route: PageRoute, sectionId?: string) => void;
  state: LearningState;
  updateState: (updater: (prev: LearningState) => LearningState) => void;
  markMissionComplete: (key: MissionKey) => void;
  completedCount: number;
  resetAllProgress: () => void;
}

const LearningContext = createContext<LearningContextValue | null>(null);

const VALID_ROUTES: PageRoute[] = [
  'beranda',
  'pengenalan',
  'cp-tp',
  'misi-1',
  'misi-2',
  'misi-3',
  'misi-4',
  'misi-5',
  'misi-6',
  'materi',
  'aktivitas',
  'evaluasi',
  'guru',
  'pengembang',
];

function parseHashRoute(): { route: PageRoute; section: string | null } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { route: 'beranda', section: null };
  const [routePart, sectionPart] = raw.split('/');
  if (VALID_ROUTES.includes(routePart as PageRoute)) {
    return { route: routePart as PageRoute, section: sectionPart || null };
  }
  return { route: 'beranda', section: null };
}

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialHash = parseHashRoute();
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [route, setRoute] = useState<PageRoute>(initialHash.route);
  const [targetSection, setTargetSection] = useState<string | null>(initialHash.section);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(SOUND_STORAGE_KEY);
      if (saved === 'false') return false;
    } catch {
      // ignore
    }
    return true;
  });

  const [state, setState] = useState<LearningState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_STATE,
          ...parsed,
          completedMissions: { ...DEFAULT_STATE.completedMissions, ...parsed.completedMissions },
          misi1: { ...DEFAULT_STATE.misi1, ...parsed.misi1 },
          misi2: { ...DEFAULT_STATE.misi2, ...parsed.misi2 },
          misi3: {
            lkpd: {
              ...DEFAULT_STATE.misi3.lkpd,
              ...(parsed.misi3?.lkpd || {}),
              organNotes: {
                ...createInitialOrganNotes(),
                ...(parsed.misi3?.lkpd?.organNotes || {}),
              },
              flowChart: {
                ...DEFAULT_STATE.misi3.lkpd.flowChart,
                ...(parsed.misi3?.lkpd?.flowChart || {}),
              },
            },
          },
          misi4: { ...DEFAULT_STATE.misi4, ...parsed.misi4 },
          misi5: { ...DEFAULT_STATE.misi5, ...parsed.misi5 },
          misi6: {
            ...DEFAULT_STATE.misi6,
            ...parsed.misi6,
            rubric: { ...DEFAULT_STATE.misi6.rubric, ...(parsed.misi6?.rubric || {}) },
            thinkAnswers: { ...DEFAULT_STATE.misi6.thinkAnswers, ...(parsed.misi6?.thinkAnswers || {}) },
            dhetikReflection: {
              ...DEFAULT_STATE.misi6.dhetikReflection,
              ...(parsed.misi6?.dhetikReflection || {}),
            },
          },
          evaluasi: { ...DEFAULT_STATE.evaluasi, ...parsed.evaluasi },
          studentProfile: { ...DEFAULT_STATE.studentProfile, ...(parsed.studentProfile || {}) },
          tutorialVideoUrl: parsed.tutorialVideoUrl || '',
        };
      }
    } catch {
      // Fallback safely to default state
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota exceeded safely
    }
  }, [state]);

  useEffect(() => {
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, String(soundEnabled));
    } catch {
      // Ignore safely
    }
  }, [soundEnabled]);

  const toggleSoundEnabled = () => {
    setSoundEnabled((prev) => !prev);
  };

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setRoute(parsed.route);
      setTargetSection(parsed.section);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (nextRoute: PageRoute, sectionId?: string) => {
    const nextHash = sectionId ? `#${nextRoute}/${sectionId}` : `#${nextRoute}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(nextRoute);
    setTargetSection(sectionId || null);
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (!targetSection) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetSection);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [route, targetSection]);

  const clearTargetSection = () => setTargetSection(null);

  const updateState = (updater: (prev: LearningState) => LearningState) => {
    setState((prev) => updater(prev));
  };

  const markMissionComplete = (key: MissionKey) => {
    setState((prev) => ({
      ...prev,
      completedMissions: {
        ...prev.completedMissions,
        [key]: true,
      },
    }));
  };

  const completedCount = Object.values(state.completedMissions).filter(Boolean).length;

  const resetAllProgress = () => {
    setState(DEFAULT_STATE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const saveStudentProfile = (profile: StudentProfile) => {
    const cleanProfile: StudentProfile = {
      fullName: profile.fullName.trim(),
      className: profile.className.trim(),
      absenNumber: profile.absenNumber.trim(),
    };
    setState((prev) => ({
      ...prev,
      studentProfile: cleanProfile,
      evaluasi: {
        ...prev.evaluasi,
        studentName: prev.evaluasi.studentName.trim() ? prev.evaluasi.studentName : cleanProfile.fullName,
        studentClass: prev.evaluasi.studentClass.trim() ? prev.evaluasi.studentClass : cleanProfile.className,
        studentAbsen: prev.evaluasi.studentAbsen.trim() ? prev.evaluasi.studentAbsen : cleanProfile.absenNumber,
      },
      misi3: {
        ...prev.misi3,
        lkpd: {
          ...prev.misi3.lkpd,
          className: prev.misi3.lkpd.className.trim() ? prev.misi3.lkpd.className : cleanProfile.className,
        },
      },
      misi6: {
        ...prev.misi6,
        studentOrGroup: prev.misi6.studentOrGroup.trim() ? prev.misi6.studentOrGroup : cleanProfile.fullName,
      },
    }));
  };

  const selectRole = (role: UserRole | null) => {
    setUserRole(role);
    if (role === 'murid') {
      navigateTo('beranda');
    } else if (role === 'guru') {
      navigateTo('guru');
    }
  };

  const completeStudentLogin = (profile: StudentProfile) => {
    saveStudentProfile(profile);
    setUserRole('murid');
    navigateTo('beranda');
  };

  return (
    <LearningContext.Provider
      value={{
        userRole,
        selectRole,
        completeStudentLogin,
        saveStudentProfile,
        soundEnabled,
        toggleSoundEnabled,
        route,
        targetSection,
        clearTargetSection,
        navigateTo,
        state,
        updateState,
        markMissionComplete,
        completedCount,
        resetAllProgress,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
};

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning must be used inside LearningProvider');
  }
  return ctx;
}

export function buildStudentRowFromState(s: LearningState): string[] {
  const doneMissions = Object.entries(s.completedMissions)
    .filter(([, done]) => done)
    .map(([key]) => key.toUpperCase());
  const studentName =
    s.studentProfile?.fullName?.trim() ||
    s.evaluasi.studentName.trim() ||
    s.misi6.studentOrGroup.trim() ||
    s.misi3.lkpd.groupName.trim() ||
    'Murid (Belum Diisi)';
  const studentClass =
    s.studentProfile?.className?.trim() ||
    s.evaluasi.studentClass.trim() ||
    s.misi3.lkpd.className.trim() ||
    '-';
  const absen = s.studentProfile?.absenNumber?.trim() || s.evaluasi.studentAbsen.trim() || '-';
  const lkpdFilledCount = s.misi3.lkpd.observations.filter((o) => o.foodName.trim()).length;
  const lkpdStatus = s.misi3.lkpd.saved
    ? `Tersimpan (${lkpdFilledCount} pengamatan)`
    : lkpdFilledCount > 0
    ? `Proses (${lkpdFilledCount} pengamatan)`
    : 'Belum diisi';
  const diskusiSummary =
    s.misi4.q1.trim() || s.misi4.findings.trim()
      ? `${(s.misi4.q1 || s.misi4.findings).slice(0, 100)}`
      : '-';
  const menuItems = [
    ...s.misi6.breakfast.pokok,
    ...s.misi6.breakfast.lauk,
    ...s.misi6.breakfast.sayur,
    ...s.misi6.breakfast.buah,
    ...s.misi6.lunch.pokok,
    ...s.misi6.lunch.lauk,
    ...s.misi6.lunch.sayur,
    ...s.misi6.lunch.buah,
  ];
  const menuSummary = menuItems.length > 0 ? menuItems.slice(0, 8).join(', ') : 'Belum dirancang';
  const promise = s.misi6.promiseText.trim() || '-';
  const scoreStr = s.evaluasi.submitted ? String(s.evaluasi.score) : 'Belum dikerjakan';
  const predikat = !s.evaluasi.submitted
    ? 'Belum Evaluasi'
    : s.evaluasi.score >= 90
    ? 'Sangat Baik'
    : s.evaluasi.score >= 70
    ? 'Baik'
    : 'Perlu Bimbingan';

  return [
    new Date().toLocaleDateString('id-ID'),
    studentName,
    studentClass,
    absen,
    `${doneMissions.length}/6 (${doneMissions.join(', ') || '-'})`,
    lkpdStatus,
    diskusiSummary,
    menuSummary,
    promise,
    scoreStr,
    predikat,
  ];
}
