import { useEffect, useRef, useState } from 'react';
import { LOGO_IMAGE_URL, THEME_CONFIG, canEditCouncil } from '../data/defaults';
import type { Role, ThemeKey } from '../types/tnw';
import { MaterialIcon, SafeImage } from './Common';

interface HeaderProps {
  role: Role;
  guestNickname: string;
  currentTheme: ThemeKey;
  onSelectTheme: (theme: ThemeKey) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenNicknameModal: () => void;
  onOpenSiteEditModal: () => void;
  onToggleLogin: () => void;
}

const THEME_KEYS: ThemeKey[] = ['white', 'grey', 'yellow', 'yellow-grey', 'black'];

export function Header({
  role,
  guestNickname,
  currentTheme,
  onSelectTheme,
  onNavigateSection,
  onOpenNicknameModal,
  onOpenSiteEditModal,
  onToggleLogin,
}: HeaderProps) {
  const [themeOpen, setThemeOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleDocClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    document.addEventListener('click', handleDocClick);
    return () => document.removeEventListener('click', handleDocClick);
  }, []);

  const isStaff = canEditCouncil(role);

  const getRoleBadgeLabel = () => {
    if (role === 'admin') return 'admin NEW GEN TNW (แก้ไขได้ทั้งหมด)';
    if (role === 'president') return 'CEO (แก้ไข + ใส่ QR ได้)';
    if (role === 'council') return 'NEW GEN MEMBER';
    return guestNickname ? `ผู้เยี่ยมชม: ${guestNickname}` : 'ผู้เยี่ยมชม';
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest/95 border-b border-light-outline-variant backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigateSection('top')}
          className="flex items-center gap-gutter-sm group text-left shrink-0 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-md overflow-hidden border border-light-outline-variant bg-light-primary-container shrink-0 transition-transform duration-state-change group-hover:scale-105">
            <SafeImage
              src={LOGO_IMAGE_URL}
              alt="โลโก้ NEW GEN TNW"
              className="w-full h-full object-cover"
              fallbackLabel="TNW"
              fallbackIcon="school"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-light-on-surface tracking-tight whitespace-nowrap">
              NEW GEN TNW
            </span>
            <span className="font-body text-label-sm text-light-secondary whitespace-nowrap">
              สภานักเรียนยุคใหม่
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav aria-label="เมนูหลัก" className="hidden lg:flex items-center gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigateSection('top')}
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            หน้าแรก
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('calendar')}
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            ปฏิทินกิจกรรม
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('council')}
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            ทำเนียบสภานักเรียน
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('consultation')}
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            กล่องคำปรึกษาส่วนตัว
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('merch')}
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            กระเป๋าผ้า TNW
          </button>
        </nav>

        {/* Role Status, Guest Nickname, Theme Switcher & Admin Mode Toggle */}
        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm relative shrink-0">
          <span
            role="status"
            className={`hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full font-label text-label-sm shrink-0 whitespace-nowrap ${
              isStaff
                ? 'bg-light-primary-container text-light-on-primary-container'
                : 'bg-light-secondary-container text-light-on-secondary-container'
            }`}
          >
            <MaterialIcon name={isStaff ? 'verified_user' : 'visibility'} className="text-label-lg" />
            <span>{getRoleBadgeLabel()}</span>
          </span>

          {role === 'guest' && (
            <button
              type="button"
              onClick={onOpenNicknameModal}
              aria-label="ตั้งชื่อเล่นผู้เยี่ยมชม"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-high active:scale-95 transition-transform duration-state-change shrink-0 whitespace-nowrap cursor-pointer"
            >
              <MaterialIcon name="face" className="text-title-md text-light-primary" />
              <span className="hidden md:inline">{guestNickname || 'ตั้งชื่อเล่น'}</span>
            </button>
          )}

          {/* Theme Switcher Button */}
          <div className="relative" ref={popoverRef}>
            <button
              type="button"
              aria-expanded={themeOpen}
              aria-controls="theme-menu-popover"
              onClick={(e) => {
                e.stopPropagation();
                setThemeOpen((prev) => !prev);
              }}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-high active:scale-95 transition-transform duration-state-change shrink-0 whitespace-nowrap cursor-pointer"
            >
              <MaterialIcon name="palette" className="text-title-md text-light-primary" />
              <span className="hidden sm:inline">{THEME_CONFIG[currentTheme].label}</span>
            </button>

            {themeOpen && (
              <div
                id="theme-menu-popover"
                className="absolute right-0 mt-gutter-sm w-52 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-sm shadow-xl z-50 flex flex-col gap-gutter-xs"
              >
                <p className="px-gutter-sm py-gutter-xs font-label text-label-sm text-light-on-surface-variant">
                  เลือกสีธีมพื้นหลัง
                </p>
                {THEME_KEYS.map((tKey) => {
                  const t = THEME_CONFIG[tKey];
                  const active = tKey === currentTheme;
                  return (
                    <button
                      key={tKey}
                      type="button"
                      onClick={() => {
                        onSelectTheme(tKey);
                        setThemeOpen(false);
                      }}
                      className={`flex items-center justify-between gap-gutter-sm w-full px-gutter-sm py-gutter-xs rounded-md text-left font-label text-label-lg text-light-on-surface transition-colors cursor-pointer ${
                        active ? 'bg-light-primary-container/35' : 'hover:bg-light-surface-container-low'
                      }`}
                    >
                      <span className="flex items-center gap-gutter-sm">
                        <span
                          className={`w-4 h-4 rounded-full border border-light-outline shrink-0 ${t.swatchClass}`}
                        />
                        <span>{t.label}</span>
                      </span>
                      {active && <MaterialIcon name="check" className="text-label-lg text-light-primary" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {role === 'admin' && (
            <button
              type="button"
              onClick={onOpenSiteEditModal}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg hover:brightness-95 active:scale-95 transition-transform duration-state-change shrink-0 whitespace-nowrap cursor-pointer"
            >
              <MaterialIcon name="tune" className="text-title-md" />
              <span className="hidden md:inline">แก้ไขหน้าเว็บ</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleLogin}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 active:scale-95 transition-transform duration-state-change ease-state-change shrink-0 whitespace-nowrap cursor-pointer"
          >
            <MaterialIcon name={isStaff ? 'lock_open' : 'lock'} className="text-title-md" />
            <span>{isStaff ? 'ออกจากระบบ' : 'เข้าสู่ระบบ'}</span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Quick Navigation */}
      <nav
        aria-label="เมนูทางลัดมือถือ"
        className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low/90 px-gutter-md py-gutter-xs flex items-center gap-gutter-xs overflow-x-auto no-scrollbar"
      >
        <button
          type="button"
          onClick={() => onNavigateSection('top')}
          className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface whitespace-nowrap shrink-0 cursor-pointer"
        >
          หน้าแรก
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection('calendar')}
          className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface whitespace-nowrap shrink-0 cursor-pointer"
        >
          ปฏิทินกิจกรรม
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection('council')}
          className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface whitespace-nowrap shrink-0 cursor-pointer"
        >
          ทำเนียบสภา
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection('consultation')}
          className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface whitespace-nowrap shrink-0 cursor-pointer"
        >
          กล่องคำปรึกษา
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection('merch')}
          className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface whitespace-nowrap shrink-0 cursor-pointer"
        >
          กระเป๋าผ้า TNW
        </button>
      </nav>
    </header>
  );
}
