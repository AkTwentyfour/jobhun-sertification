import { AnimY } from './animations';
import { InfiniteSliderBasic } from './app-infinite-slider';

export default function Primacy() {
    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-5xl px-6">
                <AnimY className="mb-10 text-center">
                    <h2 className="text-xl font-bold">Klien AnyDros</h2>
                    <p className="mx-auto mt-3 hidden max-w-xl text-sm text-gray-500 sm:block">
                        Mari kita lihat siapa saja klien-klien setia anydros
                    </p>
                </AnimY>
                <InfiniteSliderBasic />
            </div>
        </section>
    );
}
