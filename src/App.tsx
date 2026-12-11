import { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarSection } from './components/CalendarSection';
import { MaterialIcon } from './components/Common';
import { ConsultationAndMerchSection } from './components/ConsultationAndMerchSection';
import { CouncilSection } from './components/CouncilSection';
import { FloatingSideChat } from './components/FloatingSideChat';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  AddEventModal,
  AddMemberModal,
  EditMemberModal,
  InboxModal,
  LoginModal,
  MerchEditModal,
  NicknameModal,
  PreorderModal,
  PrivateChatModal,
  SiteEditModal,
} from './components/Modals';
import { SideNavigationDock } from './components/SideNavigationDock';
import {
  DEFAULT_EVENTS,
  DEFAULT_INBOX_MESSAGES,
  DEFAULT_MEMBERS,
  DEFAULT_MERCH_DATA,
  DEFAULT_SITE_CONTENT,
  THEME_CONFIG,
  authenticatePasscode,
  canEditCouncil,
} from './data/defaults';
import type {
  CalendarEvent,
  ChatMessage,
  CouncilMember,
  DepartmentFilter,
  InboxMessage,
  MerchData,
  PreorderRecord,
  Role,
  SiteContent,
  ThemeKey,
} from './types/tnw';
import { copyTextWithFeedback, readStorage, writeStorage } from './utils/helpers';

export default function App() {
  const [role, setRole] = useState<Role>('guest');
  const [guestNickname, setGuestNickname] = useState<string>(() => {
    try {
      return localStorage.getItem('tnw_guest_nickname') || '';
    } catch {
      return '';
    }
  });
  const [theme, setTheme] = useState<ThemeKey>(() => {
    const saved = readStorage<ThemeKey>('tnw_theme', 'yellow-grey');
    return THEME_CONFIG[saved] ? saved : 'yellow-grey';
  });

  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    const saved = readStorage<CalendarEvent[]>('tnw_calendar_events', DEFAULT_EVENTS);
    return Array.isArray(saved) && saved.length > 0 ? saved : DEFAULT_EVENTS;
  });
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [currentMonth, setCurrentMonth] = useState<number>(11); // December (0-indexed)
  const [selectedDateStr, setSelectedDateStr] = useState<string>('2026-12-10');

  const [members, setMembers] = useState<CouncilMember[]>(() => {
    const saved = readStorage<CouncilMember[]>('tnw_council_members', DEFAULT_MEMBERS);
    return Array.isArray(saved) && saved.length > 0 ? saved : DEFAULT_MEMBERS;
  });
  const [currentFilter, setCurrentFilter] = useState<DepartmentFilter>('all');

  const [inboxMessages, setInboxMessages] = useState<InboxMessage[]>(() =>
    readStorage<InboxMessage[]>('tnw_inbox_messages', DEFAULT_INBOX_MESSAGES)
  );
  const [lastTicketId, setLastTicketId] = useState<string | null>(null);

  const [merchData, setMerchData] = useState<MerchData>(() =>
    readStorage<MerchData>('tnw_merch_data', DEFAULT_MERCH_DATA)
  );
  const [siteContent, setSiteContent] = useState<SiteContent>(() =>
    readStorage<SiteContent>('tnw_site_content', DEFAULT_SITE_CONTENT)
  );
  const [councilQrImage, setCouncilQrImage] = useState<string>(() =>
    readStorage<string>('tnw_council_qr', '')
  );
  const [merchQrImage, setMerchQrImage] = useState<string>(() =>
    readStorage<string>('tnw_merch_qr', '')
  );
  const [, setPreorders] = useState<PreorderRecord[]>(() =>
    readStorage<PreorderRecord[]>('tnw_preorders', [])
  );

  // Modals state
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [nicknameModalOpen, setNicknameModalOpen] = useState(false);
  const [addEventOpen, setAddEventOpen] = useState(false);
  const [addEventDefaultDate, setAddEventDefaultDate] = useState('2026-12-10');
  const [addMemberOpen, setAddMemberOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<CouncilMember | null>(null);
  const [preorderOpen, setPreorderOpen] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [siteEditOpen, setSiteEditOpen] = useState(false);
  const [merchEditOpen, setMerchEditOpen] = useState(false);

  // Private Chat Window state
  const [privateChatState, setPrivateChatState] = useState<{
    open: boolean;
    councilName: string;
    councilRole: string;
    councilPhoto: string;
    messages: ChatMessage[];
  }>({
    open: false,
    councilName: 'ห้องแชทคำปรึกษาส่วนตัว',
    councilRole: 'ผู้ดูแลด้านนี้ • ไม่เปิดเผยตัวตน',
    councilPhoto: '',
    messages: [],
  });

  // Highlight & Toast
  const [highlightedSection, setHighlightedSection] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2600);
  }, []);

  // Sync body class for theme
  useEffect(() => {
    document.body.className = THEME_CONFIG[theme].bodyClass;
    writeStorage('tnw_theme', theme);
  }, [theme]);

  useEffect(() => {
    writeStorage('tnw_calendar_events', events);
  }, [events]);

  useEffect(() => {
    writeStorage('tnw_council_members', members);
  }, [members]);

  useEffect(() => {
    writeStorage('tnw_inbox_messages', inboxMessages);
  }, [inboxMessages]);

  useEffect(() => {
    writeStorage('tnw_merch_data', merchData);
  }, [merchData]);

  useEffect(() => {
    writeStorage('tnw_site_content', siteContent);
  }, [siteContent]);

  useEffect(() => {
    writeStorage('tnw_council_qr', councilQrImage);
  }, [councilQrImage]);

  useEffect(() => {
    writeStorage('tnw_merch_qr', merchQrImage);
  }, [merchQrImage]);

  const handleSelectTheme = (newTheme: ThemeKey) => {
    setTheme(newTheme);
    showToast(`เปลี่ยนธีมพื้นหลังเป็น ${THEME_CONFIG[newTheme].label} แล้ว`);
  };

  const handleNavigateSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (!el) return;
    const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72);
    window.scrollTo({ top: y, behavior: 'smooth' });
    setHighlightedSection(sectionId);
    window.setTimeout(() => {
      setHighlightedSection((prev) => (prev === sectionId ? null : prev));
    }, 1200);
  };

  const handleToggleLogin = () => {
    if (canEditCouncil(role)) {
      setRole('guest');
      showToast('ออกจากระบบแล้ว กลับสู่โหมดผู้เยี่ยมชม');
    } else {
      setLoginModalOpen(true);
    }
  };

  const handleLoginAttempt = (pin: string): boolean => {
    const auth = authenticatePasscode(pin);
    if (!auth) return false;
    setRole(auth.role);
    setLoginModalOpen(false);
    showToast(auth.message);
    return true;
  };

  const handleSaveNickname = (nickname: string) => {
    setGuestNickname(nickname);
    try {
      if (nickname) localStorage.setItem('tnw_guest_nickname', nickname);
      else localStorage.removeItem('tnw_guest_nickname');
    } catch {
      // Ignore storage error
    }
    setNicknameModalOpen(false);
    showToast(nickname ? `ตั้งชื่อเล่นเป็น "${nickname}" แล้ว` : 'ตั้งค่าเป็นไม่ระบุตัวตนแล้ว');
  };

  const handleClearNickname = () => {
    setGuestNickname('');
    try {
      localStorage.removeItem('tnw_guest_nickname');
    } catch {
      // Ignore storage error
    }
    setNicknameModalOpen(false);
    showToast('ล้างชื่อเล่นแล้ว (ไม่ระบุตัวตน)');
  };

  const handleOpenAddEvent = (dateStr?: string) => {
    if (!canEditCouncil(role)) {
      showToast('เฉพาะสภานักเรียนเท่านั้น กรุณาเข้าสู่โหมดสภา');
      setLoginModalOpen(true);
      return;
    }
    setAddEventDefaultDate(dateStr || selectedDateStr);
    setAddEventOpen(true);
  };

  const handleAddEvent = (newEv: Omit<CalendarEvent, 'id'>) => {
    const created: CalendarEvent = { id: Date.now(), ...newEv };
    setEvents((prev) => [...prev, created]);
    const [y, m] = newEv.date.split('-').map(Number);
    if (y && m) {
      setCurrentYear(y);
      setCurrentMonth(m - 1);
    }
    setSelectedDateStr(newEv.date);
    setAddEventOpen(false);
    showToast(`เพิ่ม${newEv.type}ลงปฏิทินแล้ว`);
  };

  const handleDeleteEvent = (id: number) => {
    if (role !== 'admin') return;
    setEvents((prev) => prev.filter((e) => e.id !== id));
    showToast('ลบกิจกรรมเรียบร้อย');
  };

  const handleOpenAddMember = () => {
    if (!canEditCouncil(role)) {
      showToast('คนภายนอกไม่สามารถเพิ่มรายชื่อได้ กรุณาเข้าสู่โหมดสภา');
      setLoginModalOpen(true);
      return;
    }
    setAddMemberOpen(true);
  };

  const handleAddMember = (newMember: Omit<CouncilMember, 'id'>) => {
    setMembers((prev) => [...prev, { id: Date.now(), ...newMember }]);
    setAddMemberOpen(false);
    showToast('เพิ่มรายชื่อกรรมการสภาเรียบร้อย');
  };

  const handleOpenEditMember = (member: CouncilMember) => {
    if (!canEditCouncil(role)) return;
    setEditingMember(member);
  };

  const handleSaveMember = (updated: CouncilMember) => {
    setMembers((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    setEditingMember(null);
    showToast('อัปเดตข้อมูลกรรมการสภาแล้ว');
  };

  const handleDeleteMember = (id: number) => {
    if (role !== 'admin') return;
    setMembers((prev) => prev.filter((m) => m.id !== id));
    showToast('ลบรายชื่อเรียบร้อย');
  };

  const handleRequireQrAuth = () => {
    showToast('เฉพาะ admin NEW GEN TNW และประธานสภาเท่านั้นที่ใส่ QR Code ได้');
    setLoginModalOpen(true);
  };

  const handleSubmitConsultation = ({
    recipient,
    topic,
    sender,
    message,
    isAnon,
  }: {
    recipient: string;
    topic: string;
    sender: string;
    message: string;
    isAnon: boolean;
  }) => {
    const ticket = 'TNW-' + Math.floor(110 + Math.random() * 889);
    const newMsg: InboxMessage = {
      id: ticket,
      recipient,
      topic,
      sender: isAnon || !sender ? 'ไม่ระบุตัวตน' : sender,
      message,
      time: 'เมื่อสักครู่',
    };
    setInboxMessages((prev) => [newMsg, ...prev]);
    setLastTicketId(ticket);
    showToast('ส่งข้อความแล้ว กำลังเปิดหน้าต่างแชทส่วนตัว...');

    const targetMember =
      members.find((m) => recipient.includes(m.name.split(' ')[0])) ||
      members[4] ||
      members[0];

    setPrivateChatState({
      open: true,
      councilName: `แชทส่วนตัวกับ ${targetMember.name}`,
      councilRole: `${targetMember.role} • ${topic}`,
      councilPhoto: targetMember.photo,
      messages: [
        { from: 'user', text: message, time: 'เมื่อสักครู่' },
        {
          from: 'council',
          senderLabel: targetMember.name.split(' ')[0],
          text: `สวัสดีครับ ได้รับข้อความเรื่อง "${topic}" แล้วครับ สามารถพิมพ์คุยเพิ่มเติมในห้องแชทนี้ได้โดยไม่เปิดเผยตัวตนเลยครับ (แชทข้อความเท่านั้น)`,
          time: 'เมื่อสักครู่',
        },
      ],
    });
  };

  const handleOpenMerchEdit = () => {
    if (!canEditCouncil(role)) {
      showToast('เฉพาะสภานักเรียนและ admin เท่านั้นที่แก้ไขรูป/ราคากระเป๋าผ้าได้');
      setLoginModalOpen(true);
      return;
    }
    setMerchEditOpen(true);
  };

  const handleSaveMerchEdit = (updated: MerchData) => {
    setMerchData(updated);
    setMerchEditOpen(false);
    showToast('อัปเดตรูปภาพและราคากระเป๋าผ้าเรียบร้อย');
  };

  const handleSaveSiteEdit = (data: {
    heroTitle: string;
    heroDesc: string;
    merchPrice: string;
  }) => {
    setSiteContent({ heroTitle: data.heroTitle, heroDesc: data.heroDesc });
    setMerchData((prev) => ({ ...prev, price: data.merchPrice }));
    setSiteEditOpen(false);
    showToast('อัปเดตข้อมูลหน้าเว็บเรียบร้อย');
  };

  const handlePreorderSubmit = (data: { nameClass: string; quantity: number; contact: string }) => {
    const record: PreorderRecord = {
      id: 'PRE-' + Date.now(),
      ...data,
      createdAt: new Date().toISOString(),
    };
    setPreorders((prev) => {
      const next = [record, ...prev];
      writeStorage('tnw_preorders', next);
      return next;
    });
    setPreorderOpen(false);
    showToast('บันทึกการจองแล้ว กรุณาทัก LINE @newgentnw.shop เพื่อยืนยัน');
  };

  const handleCopyText = (text: string, msg: string) => {
    copyTextWithFeedback(text, msg, showToast);
  };

  const monthKey = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`;
  const monthEventsCount = events.filter((e) => e.date.startsWith(monthKey)).length;

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        role={role}
        guestNickname={guestNickname}
        currentTheme={theme}
        onSelectTheme={handleSelectTheme}
        onNavigateSection={handleNavigateSection}
        onOpenNicknameModal={() => setNicknameModalOpen(true)}
        onOpenSiteEditModal={() => setSiteEditOpen(true)}
        onToggleLogin={handleToggleLogin}
      />

      <main id="top" className="flex-1">
        <HeroSection
          theme={theme}
          siteContent={siteContent}
          monthEventsCount={monthEventsCount}
          membersCount={members.length}
          onNavigateSection={handleNavigateSection}
        />

        <CalendarSection
          theme={theme}
          role={role}
          events={events}
          currentYear={currentYear}
          currentMonth={currentMonth}
          selectedDateStr={selectedDateStr}
          isHighlighted={highlightedSection === 'calendar'}
          onPrevMonth={() => {
            if (currentMonth === 0) {
              setCurrentMonth(11);
              setCurrentYear((y) => y - 1);
            } else {
              setCurrentMonth((m) => m - 1);
            }
          }}
          onNextMonth={() => {
            if (currentMonth === 11) {
              setCurrentMonth(0);
              setCurrentYear((y) => y + 1);
            } else {
              setCurrentMonth((m) => m + 1);
            }
          }}
          onSelectDate={setSelectedDateStr}
          onOpenAddEvent={handleOpenAddEvent}
          onDeleteEvent={handleDeleteEvent}
        />

        <CouncilSection
          theme={theme}
          role={role}
          members={members}
          currentFilter={currentFilter}
          councilQrImage={councilQrImage}
          isHighlighted={highlightedSection === 'council'}
          onChangeFilter={setCurrentFilter}
          onOpenAddMember={handleOpenAddMember}
          onOpenEditMember={handleOpenEditMember}
          onDeleteMember={handleDeleteMember}
          onCopyText={handleCopyText}
          onUploadCouncilQr={(dataUrl) => {
            setCouncilQrImage(dataUrl);
            showToast('อัปโหลด QR Code ไลน์สภาเรียบร้อย');
          }}
          onRequireQrAuth={handleRequireQrAuth}
        />

        <ConsultationAndMerchSection
          role={role}
          guestNickname={guestNickname}
          inboxCount={inboxMessages.length}
          merchData={merchData}
          merchQrImage={merchQrImage}
          lastTicketId={lastTicketId}
          highlightedSection={highlightedSection}
          onSubmitConsultation={handleSubmitConsultation}
          onOpenInbox={() => setInboxOpen(true)}
          onOpenMerchEdit={handleOpenMerchEdit}
          onOpenPreorder={() => setPreorderOpen(true)}
          onCopyText={handleCopyText}
          onUploadMerchQr={(dataUrl) => {
            setMerchQrImage(dataUrl);
            showToast('อัปโหลด QR Code ไลน์พรีออเดอร์เรียบร้อย');
          }}
          onRequireQrAuth={handleRequireQrAuth}
        />
      </main>

      {/* Footer */}
      <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-gutter-xl border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-3 h-3 rounded-full bg-light-primary-container" />
            <span className="font-title text-title-md">NEW GEN TNW — สภานักเรียนโรงเรียน</span>
          </div>
          <p className="font-body text-body-md opacity-80 text-center sm:text-right">
            ติดต่อห้องสภานักเรียน อาคาร 1 ชั้น 1 • เปิดให้บริการทุกวันจันทร์–ศุกร์
          </p>
        </div>
      </footer>

      <SideNavigationDock onNavigateSection={handleNavigateSection} />
      <FloatingSideChat guestNickname={guestNickname} />

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 right-gutter-md z-50 flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-inverse-surface text-light-inverse-on-surface shadow-lg font-label text-label-lg max-w-[calc(100vw-2rem)]"
        >
          <MaterialIcon name="check_circle" className="text-title-md text-light-inverse-primary shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* All Role & Feature Modals */}
      <LoginModal
        open={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLoginAttempt={handleLoginAttempt}
      />

      <NicknameModal
        open={nicknameModalOpen}
        currentNickname={guestNickname}
        onClose={() => setNicknameModalOpen(false)}
        onSave={handleSaveNickname}
        onClear={handleClearNickname}
      />

      <AddEventModal
        open={addEventOpen}
        defaultDate={addEventDefaultDate}
        onClose={() => setAddEventOpen(false)}
        onSubmit={handleAddEvent}
      />

      <AddMemberModal
        open={addMemberOpen}
        onClose={() => setAddMemberOpen(false)}
        onSubmit={handleAddMember}
      />

      <EditMemberModal
        member={editingMember}
        onClose={() => setEditingMember(null)}
        onSubmit={handleSaveMember}
      />

      <PreorderModal
        open={preorderOpen}
        onClose={() => setPreorderOpen(false)}
        onSubmit={handlePreorderSubmit}
      />

      <InboxModal
        open={inboxOpen}
        messages={inboxMessages}
        onClose={() => setInboxOpen(false)}
      />

      <SiteEditModal
        open={siteEditOpen}
        siteContent={siteContent}
        merchPrice={merchData.price}
        onClose={() => setSiteEditOpen(false)}
        onSubmit={handleSaveSiteEdit}
      />

      <MerchEditModal
        open={merchEditOpen}
        merchData={merchData}
        onClose={() => setMerchEditOpen(false)}
        onSubmit={handleSaveMerchEdit}
      />

      <PrivateChatModal
        open={privateChatState.open}
        councilName={privateChatState.councilName}
        councilRole={privateChatState.councilRole}
        councilPhoto={privateChatState.councilPhoto}
        guestNickname={guestNickname}
        messages={privateChatState.messages}
        onClose={() => setPrivateChatState((prev) => ({ ...prev, open: false }))}
        onSendMessage={(text) =>
          setPrivateChatState((prev) => ({
            ...prev,
            messages: [...prev.messages, { from: 'user', text, time: 'ตอนนี้' }],
          }))
        }
      />
    </div>
  );
}
