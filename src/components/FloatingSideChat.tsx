import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { ChatMessage } from '../types/tnw';
import { MaterialIcon } from './Common';

interface FloatingSideChatProps {
  guestNickname: string;
}

export function FloatingSideChat({ guestNickname }: FloatingSideChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [target, setTarget] = useState('สภานักเรียนส่วนรวม');
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      from: 'council',
      senderLabel: 'สภานักเรียนส่วนรวม',
      text: 'สวัสดีครับ มีคำถาม เรื่องปรึกษา หรืออยากสอบถามกิจกรรมของสภา พิมพ์คุยในแชทนี้ได้เลยนะครับ (ไม่ระบุตัวตน • ข้อความเท่านั้น)',
      time: 'พร้อมตอบ',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [isOpen, messages]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;

    const currentTarget = target;
    setMessages((prev) => [...prev, { from: 'user', text: trimmed, time: 'ตอนนี้' }]);
    setInputText('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: 'council',
          senderLabel: currentTarget,
          text: `ได้รับข้อความแล้วครับ (${currentTarget}) จะรีบตอบกลับให้เร็วที่สุดนะครับ`,
          time: 'เมื่อสักครู่',
        },
      ]);
    }, 450);
  };

  return (
    <div className="fixed right-gutter-md bottom-gutter-lg z-40 flex flex-col items-end gap-gutter-sm">
      {isOpen && (
        <section
          aria-label="แชทข้างจอคุยกับสภานักเรียน"
          className="w-80 sm:w-96 max-w-[calc(100vw-2rem)] rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl overflow-hidden flex flex-col"
        >
          <header className="p-gutter-md bg-light-secondary text-light-on-secondary flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-9 h-9 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                <MaterialIcon name="support_agent" className="text-title-md" />
              </div>
              <div>
                <p className="font-title text-title-md">แชทกับสภานักเรียน</p>
                <p className="font-body text-label-sm opacity-90">ไม่เปิดเผยตัวตน • ข้อความเท่านั้น</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="พับหน้าต่างแชท"
              className="w-8 h-8 rounded-full bg-light-inverse-surface/20 text-light-on-secondary inline-flex items-center justify-center hover:bg-light-inverse-surface/30 cursor-pointer"
            >
              <MaterialIcon name="close" className="text-title-md" />
            </button>
          </header>

          <div className="px-gutter-md py-gutter-xs bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
            <label
              htmlFor="side-chat-target"
              className="font-label text-label-sm text-light-on-surface-variant shrink-0"
            >
              คุยกับ:
            </label>
            <select
              id="side-chat-target"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="flex-1 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-xs font-body text-label-sm text-light-on-surface"
            >
              <option value="สภานักเรียนส่วนรวม">สภานักเรียนส่วนรวม</option>
              <option value="ภานุพงศ์ (ประธานสภา)">ภานุพงศ์ (ประธานสภา)</option>
              <option value="กฤตภาส (ฝ่ายสวัสดิการ)">กฤตภาส (ฝ่ายสวัสดิการ)</option>
              <option value="ชญานิศ (ประชาสัมพันธ์)">ชญานิศ (ประชาสัมพันธ์)</option>
            </select>
          </div>

          <div
            ref={scrollRef}
            className="p-gutter-md flex flex-col gap-gutter-sm bg-light-surface h-64 overflow-y-auto"
          >
            {messages.map((msg, i) => {
              const isUser = msg.from === 'user';
              return (
                <div key={i} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-xl px-gutter-sm py-gutter-xs ${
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
            className="p-gutter-sm bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center gap-gutter-xs"
          >
            <input
              ref={inputRef}
              type="text"
              required
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="พิมพ์ข้อความคุยกับสภา..."
              className="flex-1 rounded-full border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-xs font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
            />
            <button
              type="submit"
              aria-label="ส่งข้อความ"
              className="w-9 h-9 rounded-full bg-light-primary-container text-light-on-primary-container inline-flex items-center justify-center hover:brightness-95 active:scale-95 transition-transform shrink-0 cursor-pointer"
            >
              <MaterialIcon name="send" className="text-title-md" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container border border-light-primary shadow-xl font-label text-label-lg hover:brightness-95 active:scale-95 transition-transform duration-state-change whitespace-nowrap cursor-pointer"
      >
        <MaterialIcon name="chat" className="text-title-md" />
        <span>คุยกับสภา</span>
      </button>
    </div>
  );
}
