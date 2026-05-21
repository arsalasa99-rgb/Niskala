import { LucideIcon } from "lucide-react";

// --- GLOBAL NAVIGATION ---
export enum View {
  SPLASH = 'SPLASH',
  HOME = 'HOME',
  BRANKAS_BUKTI = 'BRANKAS_BUKTI',
  PEMANTAUAN_PERANGKAT = 'PEMANTAUAN_PERANGKAT',
  ASISTEN_HUKUM = 'ASISTEN_HUKUM',
  JARINGAN_SOS = 'JARINGAN_SOS',
  RUANG_PEMULIHAN = 'RUANG_PEMULIHAN',
  EDUKASI = 'EDUKASI',
}

export interface User {
  name: string;
  email: string;
  joinDate: string;
  completedModules: number;
  reportsSubmitted: number;
}

export type SafeModeContextType = {
  isSafeMode: boolean;
  toggleSafeMode: () => void;
};

// --- DOMAIN: SRIKANDI BERCERITA ---
export interface StoryComment {
  id: number;
  author: string;
  text: string;
  date: string;
}

export interface StoryItem {
  id: number;
  title: string;
  author: string;
  excerpt: string;
  full_content: string; // HTML allowed
  category: 'Inspirasi' | 'Perjuangan' | 'Keluarga' | 'Ekonomi' | 'Pendidikan' | 'Lainnya';
  read_time: string;
  image_url: string;
  quote?: string;
  is_anonymous: boolean;
  created_at: string;
  likes_count: number;
  is_liked?: boolean;
  is_saved?: boolean;
  comments: StoryComment[];
  status: 'PUBLISHED' | 'DRAFT' | 'MODERATED';
}

// --- DOMAIN: BALE EDUKASI ---
export interface EducationMaterial {
  id: number;
  title: string;
  category: 'Hukum' | 'Kesehatan' | 'Psikologi' | 'Agama' | 'Pengasuhan' | 'Ekonomi' | 'Teknologi';
  type: 'VIDEO' | 'ARTICLE' | 'QUIZ';
  duration: string;
  thumbnail_url: string;
  author_name: string;
  views_count: string;
  summary: string;
  detailed_content?: string; // New field for specific content
  is_trending?: boolean;
  likes_count: number;
  is_liked?: boolean;
  is_saved?: boolean;
  created_at: string;
  status: 'ACTIVE' | 'ARCHIVED';
}

// --- DOMAIN: BALE INFORMASI ---
export interface OpportunityItem {
  id: number;
  title: string;
  organization: string;
  location: string;
  type: 'BEASISWA' | 'LOWONGAN' | 'KEGIATAN';
  deadline_date: string;
  posted_date: string;
  summary_text: string; 
  detail_text?: string; 
  requirements_list: string[];
  benefits_list?: string[];
  registration_link?: string;
  salary_range?: string;
  is_new?: boolean;
  is_urgent?: boolean;
  logo_color_class?: string;
  is_saved?: boolean;
  status: 'OPEN' | 'CLOSED';
  // New Fields for Simulation
  contact_info?: {
    method: 'WEB' | 'EMAIL' | 'WHATSAPP' | 'WALK_IN';
    value: string; // URL, Email, Phone Number, or Address
    person_name?: string; // For WA/Email
  };
}

// --- DOMAIN: FORUM DIALOG ---
export interface ForumComment {
  id: number;
  author_name: string;
  content: string;
  created_at: string;
}

export interface ForumReply {
  id: number;
  author_name: string;
  author_role: 'User' | 'Tokoh Adat' | 'Ahli Hukum' | 'Asri.ai' | 'Admin';
  content: string;
  likes_count: number;
  created_at: string;
  is_verified?: boolean;
  is_liked?: boolean;
  sub_comments: ForumComment[];
}

export interface ForumThread {
  id: number;
  topic: 'Adat' | 'Hukum' | 'Agama' | 'Kesetaraan' | 'Pernikahan Anak' | 'Kekerasan' | 'Kesehatan' | 'Lainnya';
  title: string;
  body_text?: string;
  author_alias: string;
  is_anonymous: boolean;
  likes_count: number;
  is_liked?: boolean;
  replies_count: number;
  created_at: string;
  replies: ForumReply[];
  thread_type: 'PANDUAN' | 'PENGALAMAN' | 'DISKUSI';
  moderation_status: 'APPROVED' | 'PENDING' | 'FLAGGED';
}

// --- DOMAIN: ASRI AI ---
export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
  is_alert?: boolean; // For safety triggers
}

export interface ChatSession {
  session_id: string;
  messages: ChatMessage[];
  last_updated: number;
}