import { AnimXL, AnimXR } from '@/components/animations/index';

export default function About() {
    return (
        <section className="bg-blue-950 py-20">
            <div className="mx-auto max-w-5xl px-6">
                <div className="flex flex-col items-center gap-12 md:flex-row">
                    <AnimXL delay={1} className="w-full md:w-1/2">
                        <img src="/assets/meet.png" alt="About" className="w-full rounded-2xl shadow-md" />
                    </AnimXL>
                    <AnimXR delay={2} className="w-full text-center md:w-1/2 md:text-left">
                        <p className="text-sm font-semibold tracking-widest text-indigo-500 uppercase">About Company</p>
                        <h2 className="mt-4 mb-4 text-xl leading-snug font-bold text-white">
                            Menyediakan solusi end-to-end dalam layanan IT, Desain, Video/fotografi, dan UI/UX design.
                        </h2>
                        <p className="text-sm leading-relaxed text-white">
                            Kami adalah perusahaan yang menyediakan layanan terintegrasi dalam IT Services, Desain, Video/Fotografi, dan UI/UX Design.
                            Dengan pendekatan holistik, kami memadukan keahlian dalam berbagai bidang untuk menciptakan solusi yang komprehensif dan
                            efektif bagi klien kami.
                        </p>
                        <p className="mt-4 hidden text-sm leading-relaxed text-white md:block">
                            Dalam setiap langkah, kami mengutamakan kualitas, inovasi, dan kepuasan pelanggan. Kami percaya bahwa dengan menyediakan
                            solusi yang terpadu dan berorientasi pada pengguna, kami dapat membantu klien kami mencapai tujuan bisnis mereka dengan
                            lebih baik.
                        </p>
                    </AnimXR>
                </div>
            </div>
        </section>
    );
}
