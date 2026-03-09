import About from '@/components/about';
import Footer from '@/components/footer';
import { Header } from '@/components/header';
import { TextLoop } from '@/components/motion-primitives/text-loop';
import Portofolio from '@/components/portfolio';
import Primacy from '@/components/primacy';
import Service from '@/components/service';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';

function useScrollAnimation() {
    useEffect(() => {
        const animateElements = () => {
            const threshold = window.innerHeight * 1.15;

            document.querySelectorAll('.anim-y:not(.anim-done-y)').forEach((el) => {
                if (el.getBoundingClientRect().top < threshold) el.classList.add('anim-done-y');
            });
            document.querySelectorAll('.anim-xr:not(.anim-done-xr)').forEach((el) => {
                if (el.getBoundingClientRect().top < threshold) el.classList.add('anim-done-xr');
            });
            document.querySelectorAll('.anim-xl:not(.anim-done-xl)').forEach((el) => {
                if (el.getBoundingClientRect().top < threshold) el.classList.add('anim-done-xl');
            });
        };

        animateElements();
        window.addEventListener('scroll', animateElements);
        return () => window.removeEventListener('scroll', animateElements);
    }, []);
}

export default function Home() {
    useScrollAnimation();
    return (
        <>
            <Header />
            <section className="mx-auto flex items-start bg-white px-4 lg:px-20 2xl:container">
                {/* <AppSidebar /> */}
                <div className="my-10 flex flex-col items-center justify-between px-10 lg:flex-row">
                    <img src="/assets/computer.png" className="block h-50 lg:hidden" />
                    <div className="flex w-full flex-col gap-3 lg:w-2/4">
                        <p className="text-md inline-flex whitespace-pre-wrap lg:text-2xl">
                            Apa Kebutuhanmu?{' '}
                            <TextLoop
                                className="overflow-y-clip"
                                transition={{
                                    type: 'spring',
                                    stiffness: 900,
                                    damping: 80,
                                    mass: 10,
                                }}
                                variants={{
                                    initial: {
                                        y: 20,
                                        rotateX: 90,
                                        opacity: 0,
                                        filter: 'blur(4px)',
                                    },
                                    animate: {
                                        y: 0,
                                        rotateX: 0,
                                        opacity: 1,
                                        filter: 'blur(0px)',
                                    },
                                    exit: {
                                        y: -20,
                                        rotateX: -90,
                                        opacity: 0,
                                        filter: 'blur(4px)',
                                    },
                                }}
                            >
                                <span className="text-yellow-500">Web Development</span>
                                <span className="text-green-500">Video Editing</span>
                                <span className="text-blue-500">Digital Designer</span>
                                <span className="text-purple-500">Content Strategic</span>
                            </TextLoop>
                        </p>
                        <p>
                            Selamat datang di halaman beranda kami! Temukan layanan unggulan kami di bidang Web Developing, Videographer, Content
                            Strategic, dan Digital Content. Dengan navigasi yang mudah, temukan solusi yang tepat untuk bisnis Anda. Bersama kami,
                            wujudkan ide menjadi kenyataan untuk kesuksesan Anda!
                        </p>
                        <Button className="w-max bg-blue-950 px-6 py-5">
                            <a href="/">
                                See More <span className="ms-2">→</span>
                            </a>
                        </Button>
                    </div>
                    <div className="w-2/4">
                        <img src="/assets/computer.png" height="450" className="ms-auto hidden lg:block" />
                    </div>
                </div>
            </section>

            {/* about */}
            <About />

            {/* service */}
            <Service />

            {/* portfolio */}
            <Portofolio />

            {/* client */}
            <Primacy />

            {/* footer */}
            <Footer />
        </>
    );
}
