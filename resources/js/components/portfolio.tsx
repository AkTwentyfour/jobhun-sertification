import { AnimY } from '@/components/animations/index';

const portfolios = [
    { title: 'Portofolio Web Development', bg: '/assets/web-development.png' },
    { title: 'Portofolio Graphic Design', bg: '/assets/graphic-design.png' },
    { title: 'Portofolio Content Strategic', bg: '/assets/content-strategic.png' },
    { title: 'Portofolio Video & Photo Editing', bg: '/assets/videography.png' },
    { title: 'Portofolio Web Development', bg: '/assets/web-development.png' },
    { title: 'Portofolio Content Strategic', bg: '/assets/meet.png' },
];

export default function Portofolio() {
    return (
        <section className="bg-blue-950 py-20 text-white">
            <div className="mx-auto max-w-5xl px-6">
                <AnimY className="mb-10 text-center">
                    <h2 className="text-xl font-bold">Portofolio</h2>
                    <p className="mx-auto mt-3 hidden max-w-xl text-sm text-gray-300 sm:block">
                        Kamu mungkin bertanya-tanya, apa yang bisa kamu harapkan dari portofolio AnyDros? Ini dia beberapa hal keren yang bisa kamu
                        temukan di sana.
                    </p>
                </AnimY>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {portfolios.map((p, i) => (
                        <AnimY key={i} delay={i + 1}>
                            <div className="card-porto" style={{ backgroundImage: `url(${p.bg})` }}>
                                <div className="card-porto-body">
                                    <div>
                                        <h3 className="mb-3 text-center text-base font-bold">{p.title}</h3>
                                        <p className="text-center text-xs leading-relaxed text-gray-200">
                                            Solusi kreatif dan inovatif yang telah kami kerjakan bersama klien-klien kami.
                                        </p>
                                    </div>
                                    <a
                                        href="/portofolio"
                                        className="mt-4 rounded-full bg-white px-5 py-2 text-sm font-semibold text-gray-900 transition-colors hover:bg-indigo-500 hover:text-white"
                                    >
                                        Selengkapnya
                                    </a>
                                </div>
                            </div>
                        </AnimY>
                    ))}
                </div>
            </div>
        </section>
    );
}
