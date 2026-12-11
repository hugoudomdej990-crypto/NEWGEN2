import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { canEditCouncil, canEditQR } from '../data/defaults';
import type { MerchData, Role } from '../types/tnw';
import { MaterialIcon, SafeImage } from './Common';

interface ConsultationAndMerchSectionProps {
  role: Role;
  guestNickname: string;
  inboxCount: number;
  merchData: MerchData;
  merchQrImage: string;
  lastTicketId: string | null;
  highlightedSection: string | null;
  onSubmitConsultation: (data: {
    recipient: string;
    topic: string;
    sender: string;
    message: string;
    isAnon: boolean;
  }) => void;
  onOpenInbox: () => void;
  onOpenMerchEdit: () => void;
  onOpenPreorder: () => void;
  onCopyText: (text: string, msg: string) => void;
  onUploadMerchQr: (dataUrl: string) => void;
  onRequireQrAuth: () => void;
}

export function ConsultationAndMerchSection({
  role,
  guestNickname,
  inboxCount,
  merchData,
  merchQrImage,
  lastTicketId,
  highlightedSection,
  onSubmitConsultation,
  onOpenInbox,
  onOpenMerchEdit,
  onOpenPreorder,
  onCopyText,
  onUploadMerchQr,
  onRequireQrAuth,
}: ConsultationAndMerchSectionProps) {
  const [recipient, setRecipient] = useState('สภานักเรียนส่วนรวม');
  const [topic, setTopic] = useState('ปรึกษาปัญหาส่วนตัว');
  const [sender, setSender] = useState(guestNickname);
  const [message, setMessage] = useState('');
  const [isAnon, setIsAnon] = useState(true);

  const merchQrInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (guestNickname && !sender.trim()) {
      setSender(guestNickname);
    } else if (!guestNickname && sender && sender === '') {
      setSender('');
    }
  }, [guestNickname, sender]);

  const staff = canEditCouncil(role);
  const qrAllowed = canEditQR(role);

  const handleConsultSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    onSubmitConsultation({
      recipient,
      topic,
      sender: sender.trim(),
      message: message.trim(),
      isAnon,
    });
    setMessage('');
    setIsAnon(true);
    setSender(guestNickname);
  };

  const handleMerchQrClick = () => {
    if (!qrAllowed) {
      onRequireQrAuth();
      return;
    }
    merchQrInputRef.current?.click();
  };

  const handleMerchQrChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        onUploadMerchQr(ev.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="consult-merch-section"
      className="py-section max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
    >
      {/* กล่องคำปรึกษาส่วนตัว */}
      <div
        id="consultation"
        className={`lg:col-span-7 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm transition-shadow duration-300 ${
          highlightedSection === 'consultation' ? 'ring-2 ring-light-primary' : ''
        }`}
      >
        <div className="flex items-start justify-between gap-gutter-md mb-gutter-lg">
          <div>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm mb-gutter-sm">
              <MaterialIcon name="shield_lock" className="text-label-lg" />
              ส่งตรงถึงสภานักเรียนแบบส่วนตัว
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              กล่องคำปรึกษาส่วนตัว
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">
              มีเรื่องไม่สบายใจ อยากเสนอไอเดีย หรือปรึกษาปัญหาในโรงเรียน ส่งข้อความส่วนตัวหาพี่ๆ สภาได้เลย
            </p>
          </div>
          {staff && (
            <button
              type="button"
              onClick={onOpenInbox}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm shrink-0 whitespace-nowrap hover:brightness-95 cursor-pointer"
            >
              <MaterialIcon name="inbox" className="text-label-lg" />
              <span>กล่องข้อความ ({inboxCount})</span>
            </button>
          )}
        </div>

        <form onSubmit={handleConsultSubmit} className="flex flex-col gap-gutter-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">ส่งถึงใคร</span>
              <select
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
              >
                <option value="สภานักเรียนส่วนรวม">สภานักเรียนส่วนรวม (ทุกคน)</option>
                <option value="ภานุพงศ์ (ประธานสภา)">ภานุพงศ์ — ประธานสภานักเรียน</option>
                <option value="ณัฐณิชา (รองประธาน)">ณัฐณิชา — รองประธานฝ่ายกิจกรรม</option>
                <option value="กฤตภาส (สวัสดิการ)">กฤตภาส — ฝ่ายสวัสดิการและรับฟังปัญหา</option>
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">หมวดหมู่เรื่อง</span>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
              >
                <option value="ปรึกษาปัญหาส่วนตัว">ปรึกษาปัญหาส่วนตัว</option>
                <option value="เสนอแนะกิจกรรมโรงเรียน">เสนอแนะกิจกรรมโรงเรียน</option>
                <option value="เรื่องสวัสดิการ/สิ่งอำนวยความสะดวก">
                  เรื่องสวัสดิการ / สิ่งอำนวยความสะดวก
                </option>
                <option value="อื่นๆ">เรื่องอื่นๆ</option>
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">
              ชื่อเล่น หรือช่องทางติดต่อกลับ (ไม่บังคับ)
            </span>
            <input
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              placeholder="เว้นว่างไว้ได้หากต้องการส่งแบบไม่ระบุตัวตน"
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">ข้อความของคุณ</span>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="พิมพ์เรื่องที่ต้องการปรึกษาหรือบอกเล่าให้สภานักเรียนฟังได้เลย..."
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
            <label className="inline-flex items-center gap-gutter-sm cursor-pointer">
              <input
                type="checkbox"
                checked={isAnon}
                onChange={(e) => setIsAnon(e.target.checked)}
                className="rounded border-light-outline text-light-primary focus:ring-light-primary-container"
              />
              <span className="font-body text-body-md text-light-on-surface-variant">
                ซ่อนตัวตนผู้ส่ง (Anonymous)
              </span>
            </label>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg shadow-sm hover:brightness-95 active:scale-95 transition-transform duration-state-change whitespace-nowrap cursor-pointer"
            >
              <MaterialIcon name="send" className="text-title-md" />
              <span>ส่งข้อความส่วนตัว</span>
            </button>
          </div>
        </form>

        {/* Success Confirmation Banner */}
        {lastTicketId && (
          <div className="mt-gutter-lg rounded-lg bg-light-secondary-container p-gutter-md flex items-start gap-gutter-md">
            <MaterialIcon
              name="check_circle"
              className="text-headline-md text-light-on-secondary-container shrink-0"
            />
            <div>
              <p className="font-title text-title-md text-light-on-secondary-container">
                ส่งคำปรึกษาส่วนตัวเรียบร้อยแล้ว
              </p>
              <p className="font-body text-body-md text-light-on-secondary-container mt-gutter-xs">
                รหัสอ้างอิง: <span className="font-mono">{lastTicketId}</span> —
                สภานักเรียนได้รับข้อความของคุณแล้วและจะดูแลอย่างเป็นความลับ
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ช่องทางติดต่อพรีออเดอร์กระเป๋าผ้า TNW */}
      <div
        id="merch"
        className={`lg:col-span-5 rounded-xl bg-light-secondary text-light-on-secondary p-gutter-lg md:p-gutter-xl shadow-md flex flex-col gap-gutter-lg transition-shadow duration-300 ${
          highlightedSection === 'merch' ? 'ring-2 ring-light-primary-container' : ''
        }`}
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm whitespace-nowrap">
            LIMITED PRE-ORDER
          </span>
          <div className="flex items-center gap-gutter-xs">
            <span className="font-mono text-mono-md opacity-90 tabular-nums">{merchData.price}</span>
            <button
              type="button"
              onClick={onOpenMerchEdit}
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-inverse-surface/25 text-light-on-secondary font-label text-label-sm hover:bg-light-inverse-surface/40 active:scale-95 transition-transform whitespace-nowrap cursor-pointer"
            >
              <MaterialIcon name={staff ? 'edit' : 'lock'} className="text-label-lg" />
              <span>{staff ? 'แก้ไขรูป/ราคา' : 'แก้ไข (เฉพาะสภา)'}</span>
            </button>
          </div>
        </div>

        <div className="rounded-lg overflow-hidden bg-light-surface-container-lowest aspect-[4/3]">
          <SafeImage
            src={merchData.photo}
            alt="กระเป๋าผ้า TNW รุ่นพิเศษ ลาย NEW GEN TNW"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-surface-enter"
            fallbackLabel="กระเป๋าผ้า TNW"
            fallbackIcon="shopping_bag"
          />
        </div>

        <div>
          <h2 className="font-headline text-headline-md text-light-on-secondary">
            พรีออเดอร์กระเป๋าผ้า TNW
          </h2>
          <p className="font-body text-body-md opacity-90 mt-gutter-xs">{merchData.desc}</p>
        </div>

        <div className="rounded-lg bg-light-inverse-surface p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <MaterialIcon name="chat" className="text-title-lg text-light-inverse-primary" />
              <div>
                <p className="font-body text-label-sm text-light-inverse-on-surface opacity-80">
                  LINE Official สำหรับสั่งจอง
                </p>
                <p className="font-mono text-mono-md text-light-inverse-on-surface">
                  @newgentnw.shop
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onCopyText('@newgentnw.shop', 'คัดลอก LINE OA สำหรับพรีออเดอร์แล้ว')}
              className="px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:brightness-95 active:scale-95 transition-transform whitespace-nowrap cursor-pointer"
            >
              คัดลอก
            </button>
          </div>

          <div className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline/30">
            <div className="flex items-center gap-gutter-sm">
              <MaterialIcon name="photo_camera" className="text-title-lg text-light-inverse-primary" />
              <div>
                <p className="font-body text-label-sm text-light-inverse-on-surface opacity-80">
                  Instagram Direct
                </p>
                <p className="font-mono text-mono-md text-light-inverse-on-surface">@newgen.tnw</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onCopyText('@newgen.tnw', 'คัดลอก Instagram @newgen.tnw แล้ว')}
              className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-high active:scale-95 transition-transform whitespace-nowrap cursor-pointer"
            >
              คัดลอก
            </button>
          </div>

          {/* Merch LINE QR Code Slot */}
          <div className="pt-gutter-sm border-t border-light-outline/30 flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-16 h-16 rounded-md bg-light-surface-container-lowest flex items-center justify-center overflow-hidden shrink-0">
                {merchQrImage ? (
                  <img
                    src={merchQrImage}
                    alt="QR Code ไลน์พรีออเดอร์"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <MaterialIcon name="qr_code_2" className="text-headline-md text-light-secondary" />
                )}
              </div>
              <div>
                <p className="font-label text-label-lg text-light-inverse-on-surface">
                  QR Code ไลน์พรีออเดอร์
                </p>
                <p className="font-body text-label-sm text-light-inverse-on-surface opacity-80">
                  สแกนสั่งจองกระเป๋าผ้า
                </p>
              </div>
            </div>
            <input
              ref={merchQrInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleMerchQrChange}
            />
            <button
              type="button"
              onClick={handleMerchQrClick}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:brightness-95 active:scale-95 transition-transform shrink-0 whitespace-nowrap cursor-pointer"
            >
              <MaterialIcon name={qrAllowed ? 'upload' : 'lock'} className="text-label-lg" />
              <span>{merchQrImage ? 'เปลี่ยน QR Code' : 'ใส่ QR'}</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenPreorder}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg shadow-sm hover:brightness-95 active:scale-95 transition-transform duration-state-change whitespace-nowrap cursor-pointer"
        >
          <MaterialIcon name="shopping_bag" className="text-title-md" />
          <span>ลงชื่อจองกระเป๋าผ้า TNW</span>
        </button>
      </div>
    </section>
  );
}
