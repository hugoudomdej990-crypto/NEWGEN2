import { useRef, type ChangeEvent } from 'react';
import { THEME_CONFIG, canEditCouncil, canEditQR } from '../data/defaults';
import type { CouncilMember, DepartmentFilter, Role, ThemeKey } from '../types/tnw';
import { MaterialIcon } from './Common';

interface CouncilSectionProps {
  theme: ThemeKey;
  role: Role;
  members: CouncilMember[];
  currentFilter: DepartmentFilter;
  councilQrImage: string;
  isHighlighted: boolean;
  onChangeFilter: (filter: DepartmentFilter) => void;
  onOpenAddMember: () => void;
  onOpenEditMember: (member: CouncilMember) => void;
  onDeleteMember: (id: number) => void;
  onCopyText: (text: string, msg: string) => void;
  onUploadCouncilQr: (dataUrl: string) => void;
  onRequireQrAuth: () => void;
}

const FILTERS: { key: DepartmentFilter; label: string }[] = [
  { key: 'all', label: 'ทั้งหมด' },
  { key: 'บริหาร', label: 'ฝ่ายบริหาร' },
  { key: 'กิจกรรม', label: 'ฝ่ายกิจกรรม' },
  { key: 'ประชาสัมพันธ์', label: 'ฝ่ายประชาสัมพันธ์' },
  { key: 'สวัสดิการ', label: 'ฝ่ายสวัสดิการ' },
];

export function CouncilSection({
  theme,
  role,
  members,
  currentFilter,
  councilQrImage,
  isHighlighted,
  onChangeFilter,
  onOpenAddMember,
  onOpenEditMember,
  onDeleteMember,
  onCopyText,
  onUploadCouncilQr,
  onRequireQrAuth,
}: CouncilSectionProps) {
  const qrInputRef = useRef<HTMLInputElement>(null);
  const isBlack = theme === 'black';
  const staff = canEditCouncil(role);
  const qrAllowed = canEditQR(role);

  const filteredMembers =
    currentFilter === 'all' ? members : members.filter((m) => m.dept === currentFilter);

  const handleQrButtonClick = () => {
    if (!qrAllowed) {
      onRequireQrAuth();
      return;
    }
    qrInputRef.current?.click();
  };

  const handleQrFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        onUploadCouncilQr(ev.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="council"
      className={`${THEME_CONFIG[theme].councilClass} ${
        isHighlighted ? 'ring-2 ring-light-primary' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
          <div>
            <h2
              className={`font-headline text-headline-lg-mobile md:text-headline-lg mb-gutter-xs ${
                isBlack ? 'text-dark-on-surface' : 'text-light-on-surface'
              }`}
            >
              ทำเนียบสภานักเรียน TNW
            </h2>
            <p
              className={`font-body text-body-md ${
                isBlack ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant'
              }`}
            >
              รายชื่อ หน้าที่ความรับผิดชอบ เบอร์ติดต่อ และ LINE ของกรรมการสภา (คนภายนอกไม่สามารถแก้ไขหรือเพิ่มข้อมูลได้)
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAddMember}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg shadow-sm hover:opacity-90 active:scale-95 transition-transform duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MaterialIcon name={staff ? 'person_add' : 'lock'} className="text-title-md" />
            <span>{staff ? 'เพิ่มรายชื่อสภา' : 'เพิ่มรายชื่อสภา (เฉพาะสภา)'}</span>
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-gutter-sm mb-gutter-xl">
          {FILTERS.map((f) => {
            const active = currentFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => onChangeFilter(f.key)}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-lg transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-high'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {filteredMembers.map((m) => (
            <article
              key={m.id}
              className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md hover:-translate-y-1 transition-transform duration-state-change"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-start justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm">
                    <div className="w-12 h-12 rounded-full bg-light-primary-container text-light-on-primary-container border border-light-outline-variant flex items-center justify-center overflow-hidden shrink-0">
                      {m.photo ? (
                        <img
                          src={m.photo}
                          alt={`รูปของ ${m.name}`}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <MaterialIcon name="person" className="text-title-lg" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-title text-title-lg text-light-on-surface">{m.name}</h3>
                      <p className="font-label text-label-lg text-light-primary">{m.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-gutter-xs shrink-0">
                    <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap">
                      {m.dept}
                    </span>
                    {staff && (
                      <button
                        type="button"
                        onClick={() => onOpenEditMember(m)}
                        aria-label={`แก้ไข ${m.name}`}
                        className="w-7 h-7 rounded-full bg-light-surface-container-low text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-container-high cursor-pointer"
                      >
                        <MaterialIcon name="edit" className="text-label-lg" />
                      </button>
                    )}
                    {role === 'admin' && (
                      <button
                        type="button"
                        onClick={() => onDeleteMember(m.id)}
                        aria-label={`ลบ ${m.name}`}
                        className="w-7 h-7 rounded-full bg-light-error-container text-light-on-error-container inline-flex items-center justify-center cursor-pointer"
                      >
                        <MaterialIcon name="delete" className="text-label-lg" />
                      </button>
                    )}
                  </div>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {m.duty}
                </p>
                {m.bio && (
                  <p className="rounded-md bg-light-surface-container-low px-gutter-sm py-gutter-xs font-body text-label-sm text-light-on-surface text-pretty">
                    “{m.bio}”
                  </p>
                )}
              </div>

              <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-md text-light-on-surface tabular-nums">
                    <MaterialIcon name="call" className="text-title-md text-light-secondary" />
                    {m.phone}
                  </span>
                  <button
                    type="button"
                    onClick={() => onCopyText(m.phone, `คัดลอกเบอร์ ${m.phone} แล้ว`)}
                    className="px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low hover:bg-light-surface-container-high font-label text-label-sm text-light-on-surface transition-colors shrink-0 whitespace-nowrap cursor-pointer"
                  >
                    คัดลอกเบอร์
                  </button>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-md text-light-on-surface">
                    <MaterialIcon name="chat_bubble" className="text-title-md text-light-primary" />
                    LINE: {m.line}
                  </span>
                  <button
                    type="button"
                    onClick={() => onCopyText(m.line, `คัดลอก LINE ${m.line} แล้ว`)}
                    className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:brightness-95 transition-colors shrink-0 whitespace-nowrap cursor-pointer"
                  >
                    คัดลอก LINE
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Council Official LINE QR Code Box */}
        <div className="mt-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-lg">
            <div className="w-28 h-28 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col items-center justify-center overflow-hidden shrink-0">
              {councilQrImage ? (
                <img
                  src={councilQrImage}
                  alt="LINE Official QR Code สภานักเรียน"
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  <MaterialIcon name="qr_code_2" className="text-headline-lg text-light-secondary" />
                  <span className="font-body text-label-sm text-light-on-surface-variant mt-gutter-xs">
                    รอ QR Code
                  </span>
                </>
              )}
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="inline-flex items-center gap-gutter-xs self-start px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                LINE OFFICIAL สภานักเรียน
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface">
                สแกน QR Code เพิ่มเพื่อน LINE สภานักเรียน TNW
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                อัปเดตข่าวสารและติดต่อสภานักเรียนได้โดยตรง • เฉพาะ{' '}
                <span className="font-label text-light-on-surface">admin NEW GEN TNW</span> และ{' '}
                <span className="font-label text-light-on-surface">ประธานสภา</span> เท่านั้นที่ใส่/เปลี่ยน QR Code ได้
              </p>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <input
              ref={qrInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleQrFileChange}
            />
            <button
              type="button"
              onClick={handleQrButtonClick}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 active:scale-95 transition-transform duration-state-change whitespace-nowrap cursor-pointer"
            >
              <MaterialIcon name={qrAllowed ? 'upload' : 'lock'} className="text-title-md" />
              <span>{councilQrImage ? 'เปลี่ยน QR Code' : 'ใส่ QR Code ไลน์สภา'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
