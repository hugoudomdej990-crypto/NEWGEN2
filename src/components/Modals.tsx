import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import type {
  ChatMessage,
  CouncilMember,
  Department,
  EventType,
  InboxMessage,
  MerchData,
  SiteContent,
} from '../types/tnw';
import { MaterialIcon, SafeImage } from './Common';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: ReactNode;
  customHeader?: ReactNode;
  noPadding?: boolean;
}

function ModalShell({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-md',
  children,
  customHeader,
  noPadding = false,
}: ModalShellProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-light-inverse-surface/60 p-4 pt-16 sm:pt-20 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl w-full ${maxWidthClass} ${
          noPadding ? 'overflow-hidden p-0' : 'p-gutter-lg'
        }`}
      >
        {customHeader ? (
          customHeader
        ) : (
          <header className="flex items-start justify-between gap-gutter-md mb-gutter-md">
            <div>
              <h2 className="font-title text-title-lg text-light-on-surface">{title}</h2>
              {subtitle && (
                <p className="font-body text-body-md text-light-on-surface-variant">{subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดหน้าต่าง"
              className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface inline-flex items-center justify-center shrink-0 hover:bg-light-surface-container-high cursor-pointer"
            >
              <MaterialIcon name="close" className="text-title-md" />
            </button>
          </header>
        )}
        {children}
      </div>
    </div>
  );
}

/* 1. Login Modal */
interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onLoginAttempt: (pin: string) => boolean;
}

export function LoginModal({ open, onClose, onLoginAttempt }: LoginModalProps) {
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [hasError, setHasError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setPin('');
      setShowPin(false);
      setHasError(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = onLoginAttempt(pin);
    if (!ok) {
      setHasError(true);
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="เข้าสู่ระบบ"
      subtitle="กรุณากรอกรหัสผ่านสำหรับผู้มีสิทธิ์ใช้งาน"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">รหัสผ่าน</span>
          <div className="relative flex items-center">
            <input
              ref={inputRef}
              type={showPin ? 'text' : 'password'}
              autoComplete="off"
              placeholder="กรอกรหัสผ่าน"
              required
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                if (hasError) setHasError(false);
              }}
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest pl-gutter-md pr-12 py-gutter-sm font-mono text-mono-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
            />
            <button
              type="button"
              onClick={() => setShowPin((prev) => !prev)}
              aria-label="แสดง/ซ่อนรหัสผ่าน"
              className="absolute right-2 w-8 h-8 rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low inline-flex items-center justify-center cursor-pointer"
            >
              <MaterialIcon name={showPin ? 'visibility_off' : 'visibility'} className="text-title-md" />
            </button>
          </div>
        </label>
        {hasError && (
          <p className="font-body text-label-sm text-light-error">
            รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง
          </p>
        )}
        <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-lg cursor-pointer"
          >
            ยกเลิก
          </button>
          <button
            type="submit"
            className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg cursor-pointer"
          >
            ยืนยัน
          </button>
        </footer>
      </form>
    </ModalShell>
  );
}

/* 2. Guest Nickname Modal */
interface NicknameModalProps {
  open: boolean;
  currentNickname: string;
  onClose: () => void;
  onSave: (nickname: string) => void;
  onClear: () => void;
}

export function NicknameModal({
  open,
  currentNickname,
  onClose,
  onSave,
  onClear,
}: NicknameModalProps) {
  const [value, setValue] = useState(currentNickname);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setValue(currentNickname);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open, currentNickname]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(value.trim());
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="ตั้งชื่อเล่นของคุณ"
      subtitle="ใช้แสดงชื่อเล่นเวลาคุยในแชทและส่งคำปรึกษา (เปลี่ยนหรือลบได้ตลอด)"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">ชื่อเล่น</span>
          <input
            ref={inputRef}
            type="text"
            maxLength={24}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="เช่น น้องมิกซ์ / ม.5/2"
            className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
          />
        </label>
        <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={onClear}
            className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm cursor-pointer"
          >
            ไม่ระบุตัวตน
          </button>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-lg cursor-pointer"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg cursor-pointer"
            >
              บันทึกชื่อเล่น
            </button>
          </div>
        </footer>
      </form>
    </ModalShell>
  );
}

/* 3. Add Event Modal */
interface AddEventModalProps {
  open: boolean;
  defaultDate: string;
  onClose: () => void;
  onSubmit: (ev: { type: EventType; title: string; date: string; time: string; location: string }) => void;
}

export function AddEventModal({ open, defaultDate, onClose, onSubmit }: AddEventModalProps) {
  const [type, setType] = useState<EventType>('กิจกรรม');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(defaultDate);
  const [time, setTime] = useState('15:30 - 17:00 น.');
  const [location, setLocation] = useState('');

  useEffect(() => {
    if (open) {
      setType('กิจกรรม');
      setTitle('');
      setDate(defaultDate || '2026-12-15');
      setTime('15:30 - 17:00 น.');
      setLocation('');
    }
  }, [open, defaultDate]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date || !time.trim() || !location.trim()) return;
    onSubmit({
      type,
      title: title.trim(),
      date,
      time: time.trim(),
      location: location.trim(),
    });
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="เพิ่มกิจกรรม / วันนัดหมาย"
      subtitle="รายการที่เพิ่มจะแสดงบนปฏิทินให้นักเรียนทุกคนเห็นทันที"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">ประเภท</span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as EventType)}
            className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
          >
            <option value="กิจกรรม">กิจกรรมโรงเรียน</option>
            <option value="นัดหมาย">วันนัดหมายสภานักเรียน</option>
          </select>
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">
            ชื่อกิจกรรม / หัวข้อนัดหมาย
          </span>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="เช่น ประชุมหัวหน้าห้อง / นัดรับกระเป๋าผ้า"
            className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
          />
        </label>
        <div className="grid grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">วันที่</span>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface"
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">เวลา</span>
            <input
              type="text"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
            />
          </label>
        </div>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">สถานที่</span>
          <input
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="เช่น หอประชุมใหญ่ TNW / ห้องสภา"
            className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
          />
        </label>
        <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-lg cursor-pointer"
          >
            ยกเลิก
          </button>
          <button
            type="submit"
            className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg cursor-pointer"
          >
            บันทึกลงปฏิทิน
          </button>
        </footer>
      </form>
    </ModalShell>
  );
}

/* 4. Add Council Member Modal */
interface AddMemberModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (member: Omit<CouncilMember, 'id'>) => void;
}

export function AddMemberModal({ open, onClose, onSubmit }: AddMemberModalProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [dept, setDept] = useState<Department>('บริหาร');
  const [duty, setDuty] = useState('');
  const [bio, setBio] = useState('');
  const [photo, setPhoto] = useState('');
  const [phone, setPhone] = useState('');
  const [line, setLine] = useState('');

  useEffect(() => {
    if (open) {
      setName('');
      setRole('');
      setDept('บริหาร');
      setDuty('');
      setBio('');
      setPhoto('');
      setPhone('');
      setLine('');
    }
  }, [open]);

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') setPhoto(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({
      name: name.trim(),
      role: role.trim(),
      dept,
      duty: duty.trim(),
      bio: bio.trim(),
      photo,
      phone: phone.trim(),
      line: line.trim(),
    });
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="เพิ่มรายชื่อกรรมการสภา"
      subtitle="ระบุชื่อ หน้าที่ เบอร์ติดต่อ และ LINE ID"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">ชื่อ-นามสกุล</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="เช่น ธนกร สุขใจ"
            className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
          />
        </label>
        <div className="grid grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">ตำแหน่ง / หน้าที่</span>
            <input
              type="text"
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="เช่น ฝ่ายวิชาการ"
              className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">หมวดฝ่าย</span>
            <select
              value={dept}
              onChange={(e) => setDept(e.target.value as Department)}
              className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
            >
              <option value="บริหาร">บริหาร</option>
              <option value="กิจกรรม">กิจกรรม</option>
              <option value="ประชาสัมพันธ์">ประชาสัมพันธ์</option>
              <option value="สวัสดิการ">สวัสดิการ</option>
            </select>
          </label>
        </div>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">รายละเอียดหน้าที่</span>
          <input
            type="text"
            required
            value={duty}
            onChange={(e) => setDuty(e.target.value)}
            placeholder="เช่น ดูแลติว O-NET และกิจกรรมวิชาการ"
            className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">คำแนะนำตัวเอง</span>
          <input
            type="text"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="เช่น ยินดีรับฟังทุกปัญหา ทักมาคุยกันได้ตลอดครับ!"
            className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">
            รูปหน้าของตัวเอง (ไม่บังคับ)
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="w-full text-body-md font-body text-light-on-surface-variant file:mr-gutter-md file:py-gutter-xs file:px-gutter-md file:rounded-full file:border-0 file:bg-light-secondary-container file:text-light-on-secondary-container file:font-label file:text-label-sm"
          />
        </label>
        <div className="grid grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">เบอร์ติดต่อ</span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="081-234-5678"
              className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface"
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">LINE ID</span>
            <input
              type="text"
              required
              value={line}
              onChange={(e) => setLine(e.target.value)}
              placeholder="@line.id"
              className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface"
            />
          </label>
        </div>
        <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-lg cursor-pointer"
          >
            ยกเลิก
          </button>
          <button
            type="submit"
            className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg cursor-pointer"
          >
            เพิ่มรายชื่อ
          </button>
        </footer>
      </form>
    </ModalShell>
  );
}

/* 5. Edit Council Member Modal */
interface EditMemberModalProps {
  member: CouncilMember | null;
  onClose: () => void;
  onSubmit: (updated: CouncilMember) => void;
}

export function EditMemberModal({ member, onClose, onSubmit }: EditMemberModalProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [duty, setDuty] = useState('');
  const [bio, setBio] = useState('');
  const [photo, setPhoto] = useState('');
  const [phone, setPhone] = useState('');
  const [line, setLine] = useState('');

  useEffect(() => {
    if (member) {
      setName(member.name);
      setRole(member.role);
      setDuty(member.duty);
      setBio(member.bio || '');
      setPhoto(member.photo);
      setPhone(member.phone);
      setLine(member.line);
    }
  }, [member]);

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') setPhoto(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!member) return;
    onSubmit({
      ...member,
      name: name.trim(),
      role: role.trim(),
      duty: duty.trim(),
      bio: bio.trim(),
      photo,
      phone: phone.trim(),
      line: line.trim(),
    });
  };

  return (
    <ModalShell
      open={!!member}
      onClose={onClose}
      title="แก้ไขข้อมูลกรรมการสภา"
      subtitle="สิทธิ์เฉพาะสภานักเรียนและ admin NEW GEN TNW"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">ชื่อ-นามสกุล</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">ตำแหน่ง / หน้าที่</span>
          <input
            type="text"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">รายละเอียดหน้าที่</span>
          <input
            type="text"
            required
            value={duty}
            onChange={(e) => setDuty(e.target.value)}
            className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">คำแนะนำตัวเอง</span>
          <input
            type="text"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="คำแนะนำตัวเองสั้นๆ"
            className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">เปลี่ยนรูปหน้าของตัวเอง</span>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="w-full text-body-md font-body text-light-on-surface-variant file:mr-gutter-md file:py-gutter-xs file:px-gutter-md file:rounded-full file:border-0 file:bg-light-secondary-container file:text-light-on-secondary-container file:font-label file:text-label-sm"
          />
        </label>
        <div className="grid grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">เบอร์ติดต่อ</span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface"
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">LINE ID</span>
            <input
              type="text"
              required
              value={line}
              onChange={(e) => setLine(e.target.value)}
              className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface"
            />
          </label>
        </div>
        <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-lg cursor-pointer"
          >
            ยกเลิก
          </button>
          <button
            type="submit"
            className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg cursor-pointer"
          >
            อัปเดตข้อมูล
          </button>
        </footer>
      </form>
    </ModalShell>
  );
}

/* 6. Tote Bag Pre-order Modal */
interface PreorderModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: { nameClass: string; quantity: number; contact: string }) => void;
}

export function PreorderModal({ open, onClose, onSubmit }: PreorderModalProps) {
  const [nameClass, setNameClass] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [contact, setContact] = useState('');

  useEffect(() => {
    if (open) {
      setNameClass('');
      setQuantity(1);
      setContact('');
    }
  }, [open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({ nameClass: nameClass.trim(), quantity, contact: contact.trim() });
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="ลงชื่อพรีออเดอร์กระเป๋าผ้า TNW"
      subtitle="กรอกข้อมูลเบื้องต้น แล้วทักยืนยันสลิปทาง LINE OA @newgentnw.shop"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">ชื่อ-นามสกุล / ชั้น-ห้อง</span>
          <input
            type="text"
            required
            value={nameClass}
            onChange={(e) => setNameClass(e.target.value)}
            placeholder="เช่น มินตรา ใจดี ม.5/2"
            className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
          />
        </label>
        <div className="grid grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">จำนวน (ใบ)</span>
            <input
              type="number"
              min={1}
              required
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface"
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">LINE ID / เบอร์โทร</span>
            <input
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="สำหรับแจ้งรับของ"
              className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
            />
          </label>
        </div>
        <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-lg cursor-pointer"
          >
            ยกเลิก
          </button>
          <button
            type="submit"
            className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg cursor-pointer"
          >
            ยืนยันการจอง
          </button>
        </footer>
      </form>
    </ModalShell>
  );
}

/* 7. Admin Inbox Modal */
interface InboxModalProps {
  open: boolean;
  messages: InboxMessage[];
  onClose: () => void;
}

export function InboxModal({ open, messages, onClose }: InboxModalProps) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      maxWidthClass="max-w-lg"
      title="กล่องคำปรึกษาส่วนตัว (สำหรับสภา)"
      subtitle="ข้อความที่นักเรียนส่งเข้ามาจะแสดงที่นี่"
    >
      <div className="flex flex-col gap-gutter-md max-h-96 overflow-y-auto">
        {messages.map((msg) => (
          <article
            key={msg.id}
            className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-label-sm text-light-primary">
                {msg.id} • ถึง {msg.recipient}
              </span>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                {msg.time}
              </span>
            </div>
            <p className="font-label text-label-lg text-light-on-surface">
              {msg.topic} (จาก: {msg.sender})
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">{msg.message}</p>
          </article>
        ))}
      </div>
    </ModalShell>
  );
}

/* 8. Site Edit Modal (Admin only) */
interface SiteEditModalProps {
  open: boolean;
  siteContent: SiteContent;
  merchPrice: string;
  onClose: () => void;
  onSubmit: (data: { heroTitle: string; heroDesc: string; merchPrice: string }) => void;
}

export function SiteEditModal({
  open,
  siteContent,
  merchPrice,
  onClose,
  onSubmit,
}: SiteEditModalProps) {
  const [heroTitle, setHeroTitle] = useState(siteContent.heroTitle);
  const [heroDesc, setHeroDesc] = useState(siteContent.heroDesc);
  const [price, setPrice] = useState(merchPrice);

  useEffect(() => {
    if (open) {
      setHeroTitle(siteContent.heroTitle);
      setHeroDesc(siteContent.heroDesc);
      setPrice(merchPrice);
    }
  }, [open, siteContent, merchPrice]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({
      heroTitle: heroTitle.trim(),
      heroDesc: heroDesc.trim(),
      merchPrice: price.trim(),
    });
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      maxWidthClass="max-w-lg"
      title="แก้ไขข้อมูลหน้าเว็บ (admin NEW GEN TNW)"
      subtitle="ปรับแก้ข้อความหน้าแรกและดูข้อมูลสิทธิ์ทั้งหมดได้เฉพาะแอดมินเว็บ"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-xs text-light-primary font-label text-label-sm">
            <MaterialIcon name="admin_panel_settings" className="text-label-lg" />
            <span>รายชื่อและรหัสผ่านระบบ (เห็นได้เฉพาะ admin NEW GEN TNW)</span>
          </div>
          <p className="font-body text-label-sm text-light-on-surface">
            • <strong>admin NEW GEN TNW</strong> (ผู้ดูแลระบบทั้งหมด):{' '}
            <code className="font-mono text-light-primary">admin28276</code>
          </p>
          <p className="font-body text-label-sm text-light-on-surface">
            • <strong>CEO</strong> (ประธานสภา):{' '}
            <code className="font-mono text-light-primary">CEOOFSTUDENT</code>
          </p>
          <p className="font-body text-label-sm text-light-on-surface">
            • <strong>NEW GEN MEMBER</strong> (คณะกรรมการ):{' '}
            <code className="font-mono text-light-primary">MEMBERNEWGEN</code>
          </p>
        </div>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">หัวข้อหลัก (Hero Title)</span>
          <input
            type="text"
            required
            value={heroTitle}
            onChange={(e) => setHeroTitle(e.target.value)}
            className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">คำอธิบายหน้าเว็บ</span>
          <textarea
            rows={3}
            required
            value={heroDesc}
            onChange={(e) => setHeroDesc(e.target.value)}
            className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">ราคากระเป๋าผ้า TNW</span>
          <input
            type="text"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full rounded-md border border-light-outline-variant px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface"
          />
        </label>
        <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-lg cursor-pointer"
          >
            ยกเลิก
          </button>
          <button
            type="submit"
            className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg cursor-pointer"
          >
            บันทึกการแก้ไข
          </button>
        </footer>
      </form>
    </ModalShell>
  );
}

/* 9. Merch Edit Modal */
interface MerchEditModalProps {
  open: boolean;
  merchData: MerchData;
  onClose: () => void;
  onSubmit: (updated: MerchData) => void;
}

export function MerchEditModal({ open, merchData, onClose, onSubmit }: MerchEditModalProps) {
  const [price, setPrice] = useState(merchData.price);
  const [desc, setDesc] = useState(merchData.desc);
  const [photo, setPhoto] = useState(merchData.photo);

  useEffect(() => {
    if (open) {
      setPrice(merchData.price);
      setDesc(merchData.desc);
      setPhoto(merchData.photo);
    }
  }, [open, merchData]);

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') setPhoto(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({
      price: price.trim(),
      desc: desc.trim(),
      photo,
    });
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="อัปเดตรูปภาพและราคากระเป๋าผ้า"
      subtitle="สิทธิ์สำหรับสภานักเรียนและ admin NEW GEN TNW"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <div className="rounded-lg overflow-hidden bg-light-surface-container-low border border-light-outline-variant aspect-[4/3]">
          <SafeImage
            src={photo}
            alt="ตัวอย่างรูปกระเป๋าผ้า TNW"
            className="w-full h-full object-cover"
            fallbackLabel="ตัวอย่างกระเป๋าผ้า"
            fallbackIcon="shopping_bag"
          />
        </div>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">
            อัปโหลดรูปภาพกระเป๋าผ้าใหม่
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="w-full text-body-md font-body text-light-on-surface-variant file:mr-gutter-md file:py-gutter-xs file:px-gutter-md file:rounded-full file:border-0 file:bg-light-primary-container file:text-light-on-primary-container file:font-label file:text-label-sm"
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">ราคากระเป๋าผ้า</span>
          <input
            type="text"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="เช่น 199 THB"
            className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface"
          />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">รายละเอียดสินค้า</span>
          <textarea
            rows={3}
            required
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
          />
        </label>
        <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-lg cursor-pointer"
          >
            ยกเลิก
          </button>
          <button
            type="submit"
            className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg cursor-pointer"
          >
            บันทึกรูปและราคา
          </button>
        </footer>
      </form>
    </ModalShell>
  );
}

/* 10. Private Anonymous Chat Window Modal */
interface PrivateChatModalProps {
  open: boolean;
  councilName: string;
  councilRole: string;
  councilPhoto: string;
  guestNickname: string;
  messages: ChatMessage[];
  onClose: () => void;
  onSendMessage: (text: string) => void;
}

export function PrivateChatModal({
  open,
  councilName,
  councilRole,
  councilPhoto,
  guestNickname,
  messages,
  onClose,
  onSendMessage,
}: PrivateChatModalProps) {
  const [text, setText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [open, messages]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setText('');
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      maxWidthClass="max-w-lg"
      noPadding
      customHeader={
        <header className="bg-light-secondary text-light-on-secondary p-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <div className="w-11 h-11 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center font-title text-title-md overflow-hidden shrink-0">
              {councilPhoto ? (
                <img src={councilPhoto} alt={councilName} className="w-full h-full object-cover" />
              ) : (
                <MaterialIcon name="support_agent" className="text-title-lg" />
              )}
            </div>
            <div>
              <h2 className="font-title text-title-md">{councilName}</h2>
              <p className="font-body text-label-sm opacity-90">{councilRole}</p>
            </div>
          </div>

          <div className="flex items-center gap-gutter-xs">
            <span
              title="ปิดใช้งานการโทรและวิดีโอคอลเพื่อความเป็นส่วนตัว"
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-inverse-surface text-light-inverse-on-surface font-label text-label-sm"
            >
              <MaterialIcon name="phone_disabled" className="text-label-lg" />
              <MaterialIcon name="videocam_off" className="text-label-lg" />
              <span className="hidden sm:inline">แชทเท่านั้น</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดหน้าต่างแชท"
              className="w-8 h-8 rounded-full bg-light-inverse-surface text-light-inverse-on-surface inline-flex items-center justify-center cursor-pointer"
            >
              <MaterialIcon name="close" className="text-title-md" />
            </button>
          </div>
        </header>
      }
    >
      <div className="px-gutter-md py-gutter-xs bg-light-primary-container/30 border-b border-light-outline-variant flex items-center gap-gutter-xs text-light-on-surface font-body text-label-sm">
        <MaterialIcon name="verified_user" className="text-label-lg text-light-primary shrink-0" />
        <span>การสนทนานี้ไม่เปิดเผยข้อมูลส่วนตัวของคุณ และไม่สามารถโทรคุยหรือวิดีโอคอลได้</span>
      </div>

      <div
        ref={scrollRef}
        className="p-gutter-md flex flex-col gap-gutter-sm bg-light-surface min-h-64 max-h-80 overflow-y-auto"
      >
        {messages.map((msg, idx) => {
          const isUser = msg.from === 'user';
          return (
            <div key={idx} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
              <div
                className={`max-w-[85%] rounded-xl px-gutter-md py-gutter-sm ${
                  isUser
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface'
                }`}
              >
                <p className="font-body text-body-md text-pretty">{msg.text}</p>
              </div>
              <span className="font-body text-label-sm text-light-on-surface-variant mt-gutter-xs">
                {isUser
                  ? guestNickname
                    ? `คุณ (${guestNickname})`
                    : 'คุณ (ไม่ระบุตัวตน)'
                  : msg.senderLabel}{' '}
                • {msg.time}
              </span>
            </div>
          );
        })}
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center gap-gutter-sm"
      >
        <input
          type="text"
          required
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="พิมพ์ข้อความพูดคุยแบบไม่ระบุตัวตน..."
          className="flex-1 rounded-full border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
        />
        <button
          type="submit"
          aria-label="ส่งข้อความแชท"
          className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary-container inline-flex items-center justify-center hover:brightness-95 active:scale-95 transition-transform shrink-0 cursor-pointer"
        >
          <MaterialIcon name="send" className="text-title-md" />
        </button>
      </form>
    </ModalShell>
  );
}
