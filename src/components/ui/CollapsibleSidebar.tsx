import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, PanelLeftClose, PanelLeftOpen } from 'lucide-react';

export interface SidebarNavItem {
  id: string;
  label: string;
  children?: SidebarNavItem[];
}

interface CollapsibleSidebarProps {
  open: boolean;
  onToggle: (open: boolean) => void;
  title: string;
  icon?: React.ReactNode;
  items: SidebarNavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  ariaLabel: string;
  collapseAriaLabel?: string;
  expandAriaLabel?: string;
  collapsedBadge?: string;
  footer?: React.ReactNode;
  forceDark?: boolean;
  groupsStorageKey?: string;
}

export const CollapsibleSidebar: React.FC<CollapsibleSidebarProps> = ({
  open,
  onToggle,
  title,
  icon,
  items,
  activeId,
  onSelect,
  ariaLabel,
  collapseAriaLabel = 'Collapse sidebar',
  expandAriaLabel = 'Open sidebar',
  collapsedBadge,
  footer,
  forceDark = false,
  groupsStorageKey,
}) => {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() => {
    if (!groupsStorageKey || typeof window === 'undefined') return {};
    try {
      const saved = window.localStorage.getItem(groupsStorageKey);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    if (!groupsStorageKey || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(groupsStorageKey, JSON.stringify(expandedGroups));
    } catch {
      // ignore storage errors
    }
  }, [expandedGroups, groupsStorageKey]);

  // Auto-expand the group containing the active item when navigating
  useEffect(() => {
    const parentGroup = items.find((item) =>
      item.children?.some((child) => child.id === activeId)
    );
    if (parentGroup) {
      setExpandedGroups((prev) =>
        prev[parentGroup.id] ? prev : { ...prev, [parentGroup.id]: true }
      );
    }
  }, [activeId, items]);

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const surfaceClass = forceDark
    ? 'border-white/[0.08] bg-[#20242D] text-[#E2E2E9]'
    : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface';

  const dividerClass = forceDark
    ? 'border-white/[0.08]'
    : 'border-light-outline-variant dark:border-dark-outline-variant';

  const titleClass = forceDark
    ? 'text-[#22E584]'
    : 'text-light-primary dark:text-brand-neon';

  const activeItemClass = forceDark
    ? 'bg-[#22E584] text-[#00391B] font-semibold'
    : 'bg-light-primary dark:bg-brand-neon text-light-on-primary dark:text-light-on-primary-container font-semibold';

  const inactiveItemClass = forceDark
    ? 'text-[#BACBBB] hover:text-[#E2E2E9] hover:bg-white/[0.04]'
    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container';

  return (
    <>
      <AnimatePresence initial={false}>
        {open && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 264, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            aria-label={ariaLabel}
            className={`absolute md:relative inset-y-0 left-0 h-full shrink-0 border-r flex flex-col justify-between overflow-hidden z-30 shadow-2xl md:shadow-none print:hidden ${surfaceClass}`}
          >
            <div className="w-[264px] flex-1 min-h-0 p-4 flex flex-col gap-4">
              <div className={`flex items-center justify-between border-b pb-3 shrink-0 ${dividerClass}`}>
                <div className="flex items-center gap-2">
                  {icon}
                  <span className={`font-mono text-label-sm uppercase font-semibold ${titleClass}`}>
                    {title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onToggle(false)}
                  aria-label={collapseAriaLabel}
                  className="p-1 rounded-sm opacity-80 hover:opacity-100 transition-opacity"
                >
                  <PanelLeftClose className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <nav className="flex-1 min-h-0 flex flex-col gap-1.5 overflow-y-auto pr-1">
                {items.map((item) => {
                  const hasChildren = Boolean(item.children && item.children.length > 0);
                  const isGroupActive =
                    hasChildren && item.children!.some((child) => child.id === activeId);
                  const active = activeId === item.id;

                  if (hasChildren) {
                    const isExpanded = Boolean(expandedGroups[item.id]);
                    return (
                      <div key={item.id} className="flex flex-col gap-1 pt-1.5 first:pt-0">
                        <button
                          type="button"
                          onClick={() => toggleGroup(item.id)}
                          aria-expanded={isExpanded}
                          className={`w-full text-left px-3 py-1.5 rounded-sm font-mono text-[11px] uppercase tracking-wider transition-colors duration-state-change flex items-center justify-between gap-2 ${
                            isGroupActive
                              ? forceDark
                                ? 'text-[#22E584] font-semibold'
                                : 'text-light-primary dark:text-brand-neon font-semibold'
                              : inactiveItemClass
                          }`}
                        >
                          <span className="truncate">{item.label}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                              isExpanded ? 'rotate-0' : '-rotate-90'
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                              className="overflow-hidden"
                            >
                              <div
                                className={`ml-3 pl-2.5 border-l flex flex-col gap-0.5 ${
                                  forceDark
                                    ? isGroupActive
                                      ? 'border-[#22E584]/40'
                                      : 'border-white/[0.1]'
                                    : isGroupActive
                                      ? 'border-light-primary/40 dark:border-brand-neon/40'
                                      : 'border-light-outline-variant dark:border-dark-outline-variant'
                                }`}
                              >
                                {item.children!.map((child) => {
                                  const childActive = activeId === child.id;
                                  return (
                                    <button
                                      key={child.id}
                                      type="button"
                                      onClick={() => {
                                        onSelect(child.id);
                                        if (typeof window !== 'undefined' && window.innerWidth < 768) {
                                          onToggle(false);
                                        }
                                      }}
                                      aria-current={childActive ? 'step' : undefined}
                                      className={`w-full text-left px-2.5 py-1.5 rounded-sm font-mono text-[11px] transition-colors duration-state-change truncate ${
                                        childActive ? activeItemClass : inactiveItemClass
                                      }`}
                                    >
                                      {child.label}
                                    </button>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelect(item.id);
                        if (typeof window !== 'undefined' && window.innerWidth < 768) {
                          onToggle(false);
                        }
                      }}
                      aria-current={active ? 'step' : undefined}
                      className={`w-full text-left px-3 py-2 rounded-sm font-mono text-[12px] transition-colors duration-state-change flex items-center justify-between ${
                        active ? activeItemClass : inactiveItemClass
                      }`}
                    >
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {footer && (
              <div className={`w-[264px] shrink-0 p-4 border-t flex flex-col gap-3 ${dividerClass}`}>
                {footer}
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>

      {!open && (
        <div className="absolute top-4 left-4 z-30 flex items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={() => onToggle(true)}
            aria-label={expandAriaLabel}
            className={`inline-flex items-center gap-2 h-9 px-3 rounded border font-mono text-label-sm uppercase transition-colors backdrop-blur-sm ${surfaceClass}`}
          >
            <PanelLeftOpen className="w-4 h-4" aria-hidden="true" />
            {collapsedBadge && <span>{collapsedBadge}</span>}
          </button>
        </div>
      )}
    </>
  );
};
