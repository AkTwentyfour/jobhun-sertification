'use client';

import { useEffect, useState } from 'react';

import { DesktopHeader } from '@/components/header/desktop-header';
import { MobileHeader } from '@/components/header/mobile-header';
import { cn } from '@/lib/utils';

export function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : 'auto';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [menuOpen]);

    return (
        <>
            <div className={cn('fixed inset-x-0 top-4 z-50 mx-auto max-w-8xl')}>
                {/* Desktop */}
                <div className="hidden w-full md:block">
                    <DesktopHeader scrolled={scrolled} />
                </div>

                {/* Mobile */}
                <div className="block md:hidden">
                    <MobileHeader
                        menuOpen={menuOpen}
                        scrolled={scrolled}
                        setMenuOpen={setMenuOpen}
                    />
                </div>
            </div>
            <div className="mb-23 lg:mb-27"></div>
        </>
    );
}
