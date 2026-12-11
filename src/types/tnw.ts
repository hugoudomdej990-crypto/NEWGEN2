export type Role = 'guest' | 'council' | 'president' | 'admin';

export type ThemeKey = 'white' | 'grey' | 'yellow' | 'yellow-grey' | 'black';

export type EventType = 'กิจกรรม' | 'นัดหมาย';

export interface CalendarEvent {
  id: number;
  type: EventType;
  date: string; // YYYY-MM-DD
  title: string;
  time: string;
  location: string;
}

export type Department = 'บริหาร' | 'กิจกรรม' | 'ประชาสัมพันธ์' | 'สวัสดิการ';
export type DepartmentFilter = 'all' | Department;

export interface CouncilMember {
  id: number;
  name: string;
  role: string;
  dept: Department;
  duty: string;
  bio: string;
  photo: string;
  phone: string;
  line: string;
}

export interface InboxMessage {
  id: string;
  recipient: string;
  topic: string;
  sender: string;
  message: string;
  time: string;
}

export interface ChatMessage {
  from: 'user' | 'council';
  senderLabel?: string;
  text: string;
  time: string;
}

export interface MerchData {
  price: string;
  desc: string;
  photo: string;
}

export interface SiteContent {
  heroTitle: string;
  heroDesc: string;
}

export interface PreorderRecord {
  id: string;
  nameClass: string;
  quantity: number;
  contact: string;
  createdAt: string;
}
