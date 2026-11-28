export type UserRole = 'murid' | 'guru';

export type PageRoute =
  | 'beranda'
  | 'pengenalan'
  | 'cp-tp'
  | 'misi-1'
  | 'misi-2'
  | 'misi-3'
  | 'misi-4'
  | 'misi-5'
  | 'misi-6'
  | 'materi'
  | 'aktivitas'
  | 'evaluasi'
  | 'guru'
  | 'pengembang';

export type MissionKey = 'd' | 'h' | 'e' | 't' | 'i' | 'k';

export type PlateCategory = 'pokok' | 'lauk' | 'sayur' | 'buah';

export type NutrientId =
  | 'karbohidrat'
  | 'protein'
  | 'lemak'
  | 'vitamin'
  | 'mineral'
  | 'air';

export type NaraPose =
  | 'welcome'
  | 'curious'
  | 'magnifying'
  | 'explaining'
  | 'discussing'
  | 'thinking'
  | 'celebrating';

export interface LocalFoodItem {
  id: string;
  name: string;
  group: string;
  plateCategory: PlateCategory;
  nutrients: string;
  benefit: string;
  emoji: string;
  accentBg: string;
}

export interface PlateFoodItem {
  id: string;
  name: string;
  category: PlateCategory;
  emoji: string;
}

export interface NutrientInfo {
  id: NutrientId;
  name: string;
  functionText: string;
  examples: string;
  sampleFood: string;
  sampleEmoji: string;
  colorBg: string;
  colorText: string;
  borderColor: string;
}

export interface DigestiveOrgan {
  id: string;
  order: number;
  name: string;
  shortRole: string;
  functionText: string;
  processText: string;
  colorHex: string;
}

export interface HabitCardItem {
  id: string;
  title: string;
  description: string;
  category: 'terapkan' | 'perbaiki';
  feedback: string;
  emoji: string;
}

export interface FoodObservationRow {
  id: string;
  foodName: string;
  nutrients: string;
  benefits: string;
  plateGroup: string;
}

export interface GalleryWorkItem {
  id: string;
  authorName: string;
  title: string;
  description: string;
  fileName: string;
  fileType: 'image' | 'pdf' | 'poster';
  dataUrl?: string;
  createdAt: string;
}

export interface MealPlanSelection {
  pokok: string[];
  lauk: string[];
  sayur: string[];
  buah: string[];
  air: string[];
}

export interface LearningState {
  completedMissions: Record<MissionKey, boolean>;
  misi1: {
    q1: string;
    q2: string;
    q3: string;
    saved: boolean;
  };
  misi2: {
    selectedHabits: string[];
    bekalItems: string[];
    bekalReason: string;
    q1: string;
    q2: string;
    q3: string;
    saved: boolean;
  };
  misi3: {
    lkpd: {
      groupName: string;
      members: string;
      className: string;
      date: string;
      observations: FoodObservationRow[];
      organNotes: Record<string, { process: string; func: string }>;
      flowChart: {
        makanan: string;
        pencernaan: string;
        penyerapan: string;
        manfaat: string;
      };
      conclusion: string;
      saved: boolean;
    };
  };
  misi4: {
    q1: string;
    q2: string;
    q3: string;
    findings: string;
    peerIdeas: string;
    feedbackReceived: string;
    revision: string;
    padletUrl: string;
    saved: boolean;
  };
  misi5: {
    videoUrl: string;
    conclusion: string;
    saved: boolean;
  };
  misi6: {
    studentOrGroup: string;
    breakfast: MealPlanSelection;
    lunch: MealPlanSelection;
    dinner: MealPlanSelection;
    customFoods: Array<{ name: string; category: PlateCategory | 'air' }>;
    menuReason: string;
    menuNutrients: string;
    menuBenefits: string;
    posterSaved: boolean;
    rubric: {
      aspect1: number;
      aspect2: number;
      aspect3: number;
      aspect4: number;
    };
    galleryWorks: GalleryWorkItem[];
    galleryPadletUrl: string;
    habitReflection: Record<number, 'Selalu' | 'Kadang-kadang' | 'Tidak Pernah'>;
    thinkAnswers: {
      q1: string;
      q2: string;
      q3: string;
      q4: string;
    };
    dhetikReflection: {
      know: string;
      feelMood: 'senang' | 'bersemangat' | 'biasa' | 'bingung' | '';
      feelText: string;
      tryText: string;
    };
    promiseText: string;
    reflectionSaved: boolean;
  };
  evaluasi: {
    studentName: string;
    studentClass: string;
    studentAbsen: string;
    answers: Record<number, string>;
    submitted: boolean;
    score: number;
  };
  studentProfile: StudentProfile;
  tutorialVideoUrl: string;
  teacherSpreadsheetId: string;
}

export interface StudentProfile {
  fullName: string;
  className: string;
  absenNumber: string;
}
