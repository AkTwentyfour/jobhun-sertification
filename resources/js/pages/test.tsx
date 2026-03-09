import About from '@/components/about';
import { AnimXL, AnimXR, AnimY } from '@/components/animations/index';
import { InfiniteSliderBasic } from '@/components/app-infinite-slider';
import Footer from '@/components/footer';
import Portofolio from '@/components/portfolio';
import Primacy from '@/components/primacy';
import Service from '@/components/service';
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

export default function AnyDros() {
    useScrollAnimation();

    return (
        <>
            {/* ── ABOUT ── */}
            <About/>

            {/* ── SERVICES ── */}
            <Service/>

            {/* ── PORTFOLIO ── */}
            <Portofolio/>

            {/* ── KEUNGGULAN ── */}
            <Primacy/>

            {/* ── FOOTER ── */}
            <Footer/>
        </>
    );
}
