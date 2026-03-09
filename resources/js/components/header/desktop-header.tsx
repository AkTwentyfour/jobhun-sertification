'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';

interface DesktopHeaderProps {
    scrolled: boolean;
}

export function DesktopHeader({ scrolled }: DesktopHeaderProps) {
    const textClass = scrolled
        ? 'text-foreground'
        : 'text-foreground dark:text-foreground';

    const links = [
        { href: '/', label: 'Beranda' },
        { href: '/profile', label: 'Profil' },
        { href: '/vision', label: 'Visi & Misi' },
        { href: '/product', label: 'Produk' },
        { href: '/contact', label: 'Kontak' },
        { href: '/about', label: 'Tentang Kami' },
    ];

    return (
        <div
            className={cn(
                'relative mx-auto flex justify-between items-center rounded-full transition-all duration-300',
                scrolled
                    ? 'bg-background/50 py-2 px-6 text-primary backdrop-blur-md'
                    : 'bg-transparent px-4 py-2 text-foreground dark:text-primary',
            )}
            style={{ maxWidth: scrolled ? '80%' : '88%' }}
        >
            {/* Logo */}
            <Link className="flex items-center gap-2" href="/">
                <img src="/assets/logo.png" className='h-15' />
                <i className="text-xl">AnyDros</i>
            </Link>

            {/* Navigation */}
            <div className="flex items-center gap-1.5">
                {links.map(({ href, label, ...props }) => (
                    <Button
                        asChild
                        className={cn('px-2 transition-all', textClass)}
                        key={label}
                        variant="ghost"
                    >
                        <Link href={href} {...props} className='text-decoration-none'>
                            {label}
                        </Link>
                    </Button>
                ))}
                <Button
                    asChild
                    className={cn(
                        'rounded-full',
                        !scrolled && '!bg-primary/10 backdrop-blur-md',
                    )}
                    variant="outline"
                >
                </Button>
            </div>

            <div className='flex gap-1'>
                <Button className={cn(
                        'rounded-full py-4 px-5',
                        !scrolled && '!bg-primary/10 backdrop-blur-md',
                    )} variant={'outline'}>
                    <Link href="/login">Masuk</Link>
                </Button>
                <Button className={cn(
                        'rounded-full py-4 px-5',
                        !scrolled && '!bg-primary/10 backdrop-blur-md',
                    )} variant={'outline'}>
                    <Link href="/register">Daftar</Link>
                </Button>
            </div>
        </div>
    );
}
