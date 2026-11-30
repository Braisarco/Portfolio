export type StudyType = 'LANGUAGE_CERTIFICATE' | 'MASTER' | 'DOCTORATE' | 'BACHELORS_DEGREE' | 'CERTIFICATE' | 'COURSE'; // ajusta a tu enum
export const STUDY_TYPES: StudyType[] = ['LANGUAGE_CERTIFICATE', 'MASTER', 'DOCTORATE', 'BACHELORS_DEGREE', 'CERTIFICATE', 'COURSE'];

/** Las fechas viajan como "YYYY-MM-DD". */
export interface Study {
  id: number;
  name: string;
  institution: string;
  stillActive: boolean;
  startDate: string;
  endDate: string | null;
  description: string | null;
  type: StudyType;
}
export type StudyInput = Omit<Study, 'id'>;

export interface WorkExperience {
  id: number;
  company: string;
  role: string;
  stillActive: boolean;
  important: boolean;
  description: string | null;
  startDate: string;
  endDate: string | null;
}
export type WorkExperienceInput = Omit<WorkExperience, 'id'>;

export interface Skill {
  id: number;
  name: string;
  important: boolean;
  workExperience: WorkExperience | null;
  studies: Study | null;
}

/** Al guardar solo hace falta el id de la relación. */
export interface SkillInput {
  name: string;
  important: boolean;
  workExperience: { id: number } | null;
  studies: { id: number } | null;
}