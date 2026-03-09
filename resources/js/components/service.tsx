import { AnimY } from '@/components/animations/index';
const services = ['Web Development', 'UI/UX Design', 'Video & Fotografi', 'Graphic Design'];
export default function Service() {
    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-5xl px-6">
                <AnimY className="mb-10 text-center">
                    <h2 className="text-xl font-bold">Ada jasa apa saja sih di AnyDros?</h2>
                    <p className="mx-auto mt-3 hidden max-w-xl text-sm text-gray-500 md:block">
                        AnyDros menawarkan beragam peran di berbagai bidang, mulai dari pengembangan perangkat lunak hingga desain grafis. Dengan
                        kesempatan karier yang menarik, Anda dapat menemukan peran yang sesuai dengan minat dan keahlian Anda.
                    </p>
                </AnimY>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {services.map((svc, i) => (
                        <AnimY key={i} delay={i + 1}>
                            <a
                                href="/services"
                                className="group flex items-center justify-between rounded-xl border border-gray-200 px-6 py-5 transition-all hover:border-indigo-400 hover:shadow-md"
                            >
                                <span className="text-lg font-semibold">{svc}</span>
                                <span className="text-sm font-medium text-indigo-500 transition-transform group-hover:translate-x-1">
                                    Selengkapnya →
                                </span>
                            </a>
                        </AnimY>
                    ))}
                </div>
            </div>
        </section>
    );
}
