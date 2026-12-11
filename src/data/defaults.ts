import type {
  CalendarEvent,
  CouncilMember,
  InboxMessage,
  MerchData,
  Role,
  SiteContent,
  ThemeKey,
} from '../types/tnw';

export const LOGO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBGthPPsV2DU4Qgj93O9hg_F0jDMUZxSVQAKiPJwanVNUoMRzsTM971D-Csn_VHIIhgtFQOo-sORNBmz0nqJkkwdoA4BMwqWaLgz8APpOurZxYyHxK0uuxV4z_mJOvrebAiZoKUFFrydoJq0HmbHf0f6ub7kHEoaVNoisx58EFfiTxQjH7o0Y4eeC5KlLrnH-6_rTcjV46CStDxH1xxOIHGvEM39dAg_Cq395YovPygkKZ2b1-ayVnukUg';

export const TOTE_BAG_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDdcCBlrnNo_DZUECO9bazs4SJ9wgrYX8HYlaRn3Bp21Pz9vUTZT-low6jL9ZoMPBaeJ5paEH8AZusi7UALRNrwWYejwocf31ppqv1c9aD3G7afBI9AS0sxT53tKRpK20SDy4JMUUu-kH65NpdKwfolDuvm6HDAg55ufi4gVL3OHNaTySsesi3-Fsw_0wPgKLEmOpwfNXxWGBd-MDopr8ju1Dg2EgkbNPNTgg5jcLg-pM8ZQgoN';

export const THAI_MONTHS = [
  'มกราคม',
  'กุมภาพันธ์',
  'มีนาคม',
  'เมษายน',
  'พฤษภาคม',
  'มิถุนายน',
  'กรกฎาคม',
  'สิงหาคม',
  'กันยายน',
  'ตุลาคม',
  'พฤศจิกายน',
  'ธันวาคม',
];

export const DEFAULT_EVENTS: CalendarEvent[] = [
  {
    id: 1,
    type: 'กิจกรรม',
    date: '2026-12-10',
    title: 'เปิดรับพรีออเดอร์กระเป๋าผ้า TNW รอบแรก',
    time: '08:30 - 16:30 น.',
    location: 'บูธสภานักเรียน หน้าอาคาร 1',
  },
  {
    id: 2,
    type: 'นัดหมาย',
    date: '2026-12-12',
    title: 'ประชุมตัวแทนห้องเตรียมงานกีฬาสี',
    time: '15:30 - 17:00 น.',
    location: 'ห้องประชุมสภานักเรียน',
  },
  {
    id: 3,
    type: 'กิจกรรม',
    date: '2026-12-18',
    title: 'TNW Music & Acoustic Break',
    time: '12:00 - 13:00 น.',
    location: 'ลานอเนกประสงค์',
  },
  {
    id: 4,
    type: 'กิจกรรม',
    date: '2026-12-24',
    title: 'กิจกรรมส่งความสุขคริสต์มาส NEW GEN',
    time: '09:00 - 15:00 น.',
    location: 'สนามหญ้ากลางโรงเรียน',
  },
  {
    id: 5,
    type: 'กิจกรรม',
    date: '2026-12-25',
    title: 'ตลาดนัดนักเรียนและประกวดแต่งกาย',
    time: '10:00 - 15:30 น.',
    location: 'โดมอเนกประสงค์',
  },
  {
    id: 6,
    type: 'นัดหมาย',
    date: '2026-12-30',
    title: 'สรุปยอดกิจกรรมส่งท้ายปี 2569',
    time: '14:00 - 16:00 น.',
    location: 'ห้องสภานักเรียน',
  },
];

export const DEFAULT_MEMBERS: CouncilMember[] = [
  {
    id: 1,
    name: 'ภานุพงศ์ วัฒนากูล',
    role: 'ประธานสภานักเรียน',
    dept: 'บริหาร',
    duty: 'ดูแลภาพรวมการดำเนินงานสภา และประสานงานกับฝ่ายบริหารโรงเรียน',
    bio: 'สวัสดีครับน้องๆ ทุกคน มีอะไรอยากให้โรงเรียนดีขึ้น ทักมาคุยกันได้เสมอครับ!',
    photo: '',
    phone: '089-412-8831',
    line: '@panu.tnw',
  },
  {
    id: 2,
    name: 'ณัฐณิชา ศรีสวัสดิ์',
    role: 'รองประธานฝ่ายกิจกรรม',
    dept: 'กิจกรรม',
    duty: 'วางแผนตารางกิจกรรมโรงเรียน กีฬาสี และงานเทศกาลตลอดปี',
    bio: 'สายกิจกรรมตัวจริง ใครมีไอเดียงานสนุกๆ มาแชร์กันได้เลยค่ะ',
    photo: '',
    phone: '082-774-1920',
    line: '@nicha.act',
  },
  {
    id: 3,
    name: 'ปวริศร์ ใจมั่น',
    role: 'เลขานุการและเหรัญญิก',
    dept: 'บริหาร',
    duty: 'จัดทำบันทึกการประชุม เอกสารโครงการ และดูแลงบประมาณสภา',
    bio: 'พร้อมดูแลเรื่องเอกสารโครงการและงบประมาณชมรมอย่างโปร่งใสครับ',
    photo: '',
    phone: '091-553-0428',
    line: '@pawarit.sec',
  },
  {
    id: 4,
    name: 'ชญานิศ รัตนวงศ์',
    role: 'หัวหน้าฝ่ายประชาสัมพันธ์',
    dept: 'ประชาสัมพันธ์',
    duty: 'ดูแลเพจ NEW GEN TNW โปสเตอร์ประชาสัมพันธ์ และพรีออเดอร์กระเป๋าผ้า',
    bio: 'ติดต่อสอบถามเรื่องกระเป๋าผ้า TNW หรือฝากประชาสัมพันธ์กิจกรรมทักมาได้เลย!',
    photo: '',
    phone: '086-901-3345',
    line: '@chayanit.pr',
  },
  {
    id: 5,
    name: 'กฤตภาส แสงจันทร์',
    role: 'หัวหน้าฝ่ายสวัสดิการ',
    dept: 'สวัสดิการ',
    duty: 'ดูแลกล่องคำปรึกษาส่วนตัว รับเรื่องร้องเรียน และความเรียบร้อยในโรงเรียน',
    bio: 'พร้อมรับฟังทุกเรื่องอย่างเป็นความลับ ไม่ต้องเกรงใจนะครับ',
    photo: '',
    phone: '094-228-7109',
    line: '@krittapas.care',
  },
  {
    id: 6,
    name: 'พิชญาภา อินทร์ทอง',
    role: 'กรรมการฝ่ายกิจกรรมและกีฬา',
    dept: 'กิจกรรม',
    duty: 'ประสานงานชมรม ดนตรีพักเที่ยง และกิจกรรมจิตอาสา',
    bio: 'เจอกันที่ลานกิจกรรมและสนามกีฬาได้ทุกพักเที่ยงเลยค่ะ!',
    photo: '',
    phone: '085-630-4412',
    line: '@pitcha.sport',
  },
];

export const DEFAULT_INBOX_MESSAGES: InboxMessage[] = [
  {
    id: 'TNW-104',
    recipient: 'กฤตภาส (สวัสดิการ)',
    topic: 'เรื่องสวัสดิการ/สิ่งอำนวยความสะดวก',
    sender: 'ไม่ระบุตัวตน',
    message: 'อยากให้เพิ่มจุดเติมน้ำดื่มเย็นบริเวณอาคาร 3 ครับ ช่วงพักเที่ยงคิวยาวมาก',
    time: '10 ธ.ค. 11:20',
  },
  {
    id: 'TNW-105',
    recipient: 'สภานักเรียนส่วนรวม',
    topic: 'เสนอแนะกิจกรรมโรงเรียน',
    sender: 'ม.4/3',
    message: 'อยากให้จัดบอร์ดเกมคลายเครียดช่วงพักกลางวันเดือนละครั้งครับ',
    time: '10 ธ.ค. 14:05',
  },
];

export const DEFAULT_MERCH_DATA: MerchData = {
  price: '199 THB',
  desc: 'กระเป๋าผ้าแคนวาสหนา 14 oz จุหนังสือและ iPad ได้สบาย สกรีนลาย NEW GEN TNW สีเหลือง-เทาสุดเท่ รายได้สมทบทุนกิจกรรมนักเรียน',
  photo: TOTE_BAG_IMAGE_URL,
};

export const DEFAULT_SITE_CONTENT: SiteContent = {
  heroTitle: 'NEW GEN TNW พลังสร้างสรรค์ของนักเรียนทุกคน',
  heroDesc:
    'ติดตามตารางกิจกรรมโรงเรียน เช็กรายชื่อและช่องทางติดต่อกรรมการสภานักเรียน ส่งเรื่องปรึกษาแบบส่วนตัว หรือสั่งจองกระเป๋าผ้า TNW รุ่นพิเศษได้ครบจบในที่เดียว',
};

export interface ThemeDefinition {
  key: ThemeKey;
  label: string;
  bodyClass: string;
  heroClass: string;
  councilClass: string;
  swatchClass: string;
}

export const THEME_CONFIG: Record<ThemeKey, ThemeDefinition> = {
  white: {
    key: 'white',
    label: 'สีขาว',
    bodyClass:
      'bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container',
    heroClass:
      'relative overflow-hidden bg-light-surface-container-lowest border-b border-light-outline-variant transition-colors duration-surface-enter',
    councilClass:
      'py-section bg-light-surface-container-low border-y border-light-outline-variant transition-colors duration-surface-enter',
    swatchClass: 'bg-light-surface-container-lowest',
  },
  grey: {
    key: 'grey',
    label: 'สีเทา',
    bodyClass:
      'bg-light-secondary-container text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container',
    heroClass:
      'relative overflow-hidden bg-light-secondary-container border-b border-light-outline-variant transition-colors duration-surface-enter',
    councilClass:
      'py-section bg-light-surface-container-high border-y border-light-outline-variant transition-colors duration-surface-enter',
    swatchClass: 'bg-light-secondary',
  },
  yellow: {
    key: 'yellow',
    label: 'สีเหลือง',
    bodyClass:
      'bg-light-primary-container/30 text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container',
    heroClass:
      'relative overflow-hidden bg-light-primary-container/40 border-b border-light-outline-variant transition-colors duration-surface-enter',
    councilClass:
      'py-section bg-light-primary-container/20 border-y border-light-outline-variant transition-colors duration-surface-enter',
    swatchClass: 'bg-light-primary-container',
  },
  'yellow-grey': {
    key: 'yellow-grey',
    label: 'สีเหลืองเทา',
    bodyClass:
      'bg-gradient-to-br from-light-primary-container/35 via-light-surface to-light-secondary-container text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container',
    heroClass:
      'relative overflow-hidden bg-gradient-to-br from-light-primary-container/45 to-light-secondary-container/70 border-b border-light-outline-variant transition-colors duration-surface-enter',
    councilClass:
      'py-section bg-gradient-to-r from-light-secondary-container/60 to-light-primary-container/25 border-y border-light-outline-variant transition-colors duration-surface-enter',
    swatchClass: 'bg-gradient-to-br from-light-primary-container to-light-secondary',
  },
  black: {
    key: 'black',
    label: 'สีดำ',
    bodyClass:
      'bg-dark-surface text-dark-on-surface font-body antialiased selection:bg-dark-primary-container selection:text-dark-on-primary-container',
    heroClass:
      'relative overflow-hidden bg-dark-surface-container-low text-dark-on-surface border-b border-dark-outline-variant transition-colors duration-surface-enter',
    councilClass:
      'py-section bg-dark-surface-container text-dark-on-surface border-y border-dark-outline-variant transition-colors duration-surface-enter',
    swatchClass: 'bg-dark-surface',
  },
};

export function authenticatePasscode(rawInput: string): { role: Role; message: string } | null {
  const pw = rawInput.trim().toLowerCase();
  if (pw === 'admin28276') {
    return { role: 'admin', message: 'ยินดีต้อนรับ admin NEW GEN TNW (แก้ไขได้ทั้งหมด)' };
  }
  if (pw === 'ceoofstudent') {
    return { role: 'president', message: 'ยินดีต้อนรับ CEO (ประธานสภา) เรียบร้อย' };
  }
  if (pw === 'membernewgen') {
    return { role: 'council', message: 'ยินดีต้อนรับ NEW GEN MEMBER (คณะกรรมการ) เรียบร้อย' };
  }
  return null;
}

export function canEditCouncil(role: Role): boolean {
  return role === 'council' || role === 'president' || role === 'admin';
}

export function canEditQR(role: Role): boolean {
  return role === 'president' || role === 'admin';
}
