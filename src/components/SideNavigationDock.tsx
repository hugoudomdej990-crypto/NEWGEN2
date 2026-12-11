import { MaterialIcon } from './Common';

interface SideNavigationDockProps {
  onNavigateSection: (sectionId: string) => void;
}

const DOCK_ITEMS = [
  { id: 'top', icon: 'home', label: 'หน้าแรก' },
  { id: 'calendar', icon: 'calendar_month', label: 'ปฏิทินกิจกรรม' },
  { id: 'council', icon: 'groups', label: 'ทำเนียบสภา' },
  { id: 'consultation', icon: 'forum', label: 'กล่องคำปรึกษา' },
  { id: 'merch', icon: 'shopping_bag', label: 'กระเป๋าผ้า TNW' },
];

export function SideNavigationDock({ onNavigateSection }: SideNavigationDockProps) {
  return (
    <nav
      aria-label="ปุ่มทางลัดข้าง"
      className="fixed right-gutter-md top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-gutter-xs p-gutter-xs rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant shadow-lg"
    >
      {DOCK_ITEMS.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onNavigateSection(item.id)}
          aria-label={item.label}
          className="group relative w-10 h-10 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-primary-container hover:text-light-on-primary-container transition-colors duration-state-change cursor-pointer"
        >
          <MaterialIcon name={item.icon} className="text-title-md" />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-state-change absolute right-12 px-gutter-sm py-gutter-xs rounded-md bg-light-inverse-surface text-light-inverse-on-surface font-label text-label-sm whitespace-nowrap shadow-md">
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
}
