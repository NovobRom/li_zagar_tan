'use client';

import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
    navItems: Array<{ href: string; label: string }>;
    activeSection: string;
    onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
    brandName: string;
    bookingLabel: string;
    menuLabel: string;
    closeLabel: string;
}

export default function MobileMenu({
    isOpen,
    onClose,
    navItems,
    activeSection,
    onNavClick,
    brandName,
    bookingLabel,
    menuLabel,
    closeLabel,
}: MobileMenuProps) {
    const panelRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Move focus into the open menu, keep Tab inside it, close on Escape
    useEffect(() => {
        if (!isOpen) return;

        closeButtonRef.current?.focus({ preventScroll: true });

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
                return;
            }
            if (e.key !== 'Tab') return;

            const focusable = panelRef.current?.querySelectorAll<HTMLElement>('a[href], button');
            if (!focusable?.length) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            const active = document.activeElement;
            const isOutside = !panelRef.current?.contains(active);

            if (e.shiftKey && (active === first || isOutside)) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && (active === last || isOutside)) {
                e.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    return (
        <>
            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-40 nav:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={onClose}
            />

            {/* Mobile Menu Panel: inert while closed, so its links stay out of the tab order */}
            <div
                ref={panelRef}
                id="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-label={menuLabel}
                inert={!isOpen}
                className={`fixed top-0 right-0 h-full w-72 bg-white z-50 nav:hidden transform transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0 shadow-2xl' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col h-full">
                    {/* Menu Header */}
                    <div className="flex items-center justify-between p-4 border-b">
                        <span className="text-lg font-bold bg-gradient-to-r from-amber-700 via-brand-copper to-orange-700 bg-clip-text text-transparent">
                            {brandName}
                        </span>
                        <button
                            ref={closeButtonRef}
                            onClick={onClose}
                            className="p-2 text-gray-600 hover:text-amber-700 transition-colors"
                            aria-label={closeLabel}
                        >
                            <X className="w-6 h-6" aria-hidden="true" />
                        </button>
                    </div>

                    {/* Menu Items */}
                    <nav className="flex-1 py-4">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={(e) => onNavClick(e, item.href)}
                                className={`block px-6 py-3 font-medium transition-colors ${activeSection === item.href
                                    ? 'bg-amber-50 text-amber-700'
                                    : 'text-gray-700 hover:bg-amber-50 hover:text-amber-700'
                                    }`}
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    {/* Menu Footer with CTA */}
                    <div className="p-4 border-t">
                        <a
                            href="#booking"
                            onClick={(e) => onNavClick(e, '#booking')}
                            className="block w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-ink font-semibold rounded-full text-center hover:from-amber-600 hover:to-orange-600 transition-all"
                        >
                            {bookingLabel}
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}
