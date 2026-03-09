import { AnimXL, AnimXR, AnimY } from './animations';

const socials = [
    { icon: '/assets/instagram.png', name: 'Instagram' },
    { icon: '/assets/facebook.png', name: 'Facebook' },
    { icon: '/assets/x.png', name: 'Twitter / X' },
    { icon: '/assets/linkedin.png', name: 'LinkedIn' },
];

export default function Footer() {
    return (
        <footer className="bg-gray-900 py-16 text-white">
            <div className="mx-auto max-w-5xl px-6">
                <div className="mb-12 flex flex-col items-center justify-center gap-10 sm:flex-row">
                    <AnimXL delay={1} className="text-right">
                        <img src="/assets/white-logo.png" alt="AnyDros" className="h-20" />
                    </AnimXL>
                    <AnimXR delay={2} className="text-left">
                        <p className="mb-3 text-sm font-semibold text-gray-300">Kontak Kami</p>
                        <p className="flex items-center gap-2 text-sm text-gray-400">
                            <img src="/assets/mail.png" alt="mail" className="h-5" />
                            anydros@gmail.com
                        </p>
                        <p className="mt-1 flex items-center gap-2 text-sm text-gray-400">
                            <img src="/assets/telephone.png" alt="phone" className="h-5" />
                            081234567
                        </p>
                    </AnimXR>
                </div>

                <AnimY className="mb-8 text-center text-sm font-semibold tracking-widest text-gray-300 uppercase">Ikuti Kami</AnimY>

                <div className="flex flex-wrap justify-center gap-8">
                    {socials.map((s, i) => (
                        <AnimY key={i} delay={i + 1} className="flex cursor-pointer items-center gap-3 transition-opacity hover:opacity-75">
                            <img src={s.icon} alt={s.name} className="h-10 w-10 object-contain" />
                            <span className="text-sm font-medium">{s.name}</span>
                        </AnimY>
                    ))}
                </div>

                <AnimY className="mt-8 text-center text-sm font-semibold tracking-widest text-gray-300 uppercase">Design by Ahmad Kamaludin</AnimY>
            </div>
        </footer>
    );
}
