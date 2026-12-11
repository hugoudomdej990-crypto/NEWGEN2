import { LOGO_IMAGE_URL, THEME_CONFIG } from '../data/defaults';
import type { SiteContent, ThemeKey } from '../types/tnw';
import { MaterialIcon, SafeImage } from './Common';

interface HeroSectionProps {
  theme: ThemeKey;
  siteContent: SiteContent;
  monthEventsCount: number;
  membersCount: number;
  onNavigateSection: (sectionId: string) => void;
}

export function HeroSection({
  theme,
  siteContent,
  monthEventsCount,
  membersCount,
  onNavigateSection,
}: HeroSectionProps) {
  const isBlack = theme === 'black';

  return (
    <section id="hero-section" className={THEME_CONFIG[theme].heroClass}>
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg animate-enter">
          <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container">
            <MaterialIcon name="campaign" className="text-label-lg" />
            <span className="font-label text-label-sm">พอร์ทัลกลางสภานักเรียน ประจำปีการศึกษา 2569</span>
          </div>

          <h1
            className={`font-display text-display-lg-mobile lg:text-display-lg text-balance ${
              isBlack ? 'text-dark-on-surface' : 'text-light-on-surface'
            }`}
          >
            {siteContent.heroTitle}
          </h1>

          <p
            className={`font-body text-body-lg max-w-prose text-pretty ${
              isBlack ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant'
            }`}
          >
            {siteContent.heroDesc}
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={() => onNavigateSection('calendar')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg shadow-sm hover:brightness-95 active:scale-95 transition-transform duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
            >
              <MaterialIcon name="calendar_month" className="text-title-md" />
              <span>เช็กปฏิทินกิจกรรม</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateSection('consultation')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:brightness-95 active:scale-95 transition-transform duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
            >
              <MaterialIcon name="forum" className="text-title-md" />
              <span>กล่องคำปรึกษาส่วนตัว</span>
            </button>
          </div>

          {/* Quick Stats */}
          <div
            className={`grid grid-cols-3 gap-gutter-md pt-gutter-md border-t max-w-lg ${
              isBlack ? 'border-dark-outline-variant' : 'border-light-outline-variant'
            }`}
          >
            <div>
              <p
                className={`font-headline text-headline-md tabular-nums ${
                  isBlack ? 'text-dark-primary' : 'text-light-primary'
                }`}
              >
                {monthEventsCount}
              </p>
              <p
                className={`font-body text-label-sm ${
                  isBlack ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant'
                }`}
              >
                กิจกรรมเดือนนี้
              </p>
            </div>
            <div>
              <p
                className={`font-headline text-headline-md tabular-nums ${
                  isBlack ? 'text-dark-secondary' : 'text-light-secondary'
                }`}
              >
                {membersCount}
              </p>
              <p
                className={`font-body text-label-sm ${
                  isBlack ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant'
                }`}
              >
                กรรมการสภาพร้อมดูแล
              </p>
            </div>
            <div>
              <p
                className={`font-headline text-headline-md tabular-nums ${
                  isBlack ? 'text-dark-tertiary' : 'text-light-tertiary'
                }`}
              >
                100%
              </p>
              <p
                className={`font-body text-label-sm ${
                  isBlack ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant'
                }`}
              >
                เก็บความลับคำปรึกษา
              </p>
            </div>
          </div>
        </div>

        {/* Hero Artwork Card */}
        <div className="lg:col-span-5 animate-enter animate-delay-1">
          <div className="relative rounded-xl overflow-hidden border border-light-outline-variant bg-light-secondary p-gutter-md shadow-lg">
            <div className="aspect-square rounded-lg overflow-hidden bg-light-surface-container-low">
              <SafeImage
                src={LOGO_IMAGE_URL}
                alt="โปสเตอร์ NEW GEN TNW สีเหลืองเทา"
                className="w-full h-full object-cover"
                fallbackLabel="NEW GEN TNW 2569"
                fallbackIcon="campaign"
              />
            </div>
            <div className="mt-gutter-md flex items-center justify-between gap-gutter-sm text-light-on-secondary">
              <div>
                <p className="font-title text-title-md">NEW GEN TNW 2569</p>
                <p className="font-body text-label-sm opacity-90">พร้อมรับฟังทุกเสียงของชาว TNW</p>
              </div>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm shrink-0">
                OPEN
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
