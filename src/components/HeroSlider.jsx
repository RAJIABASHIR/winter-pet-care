import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';


export default function HeroSlider() {
const slides = [
{ img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200', caption: 'Cozy coats. Warmer walks.' },
{ img: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?q=80&w=1200', caption: 'Paw balm & booties for icy days.' },
{ img: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1200', caption: 'Indoor enrichment to beat the chill.' },
];
return (
<div className="rounded-2xl overflow-hidden shadow-lg" data-aos="fade-up">
<Swiper modules={[Autoplay, Pagination]} autoplay={{ delay: 3000 }} pagination={{ clickable: true }}>
{slides.map((s, i) => (
<SwiperSlide key={i}>
<div className="relative">
<img src={s.img} className="w-full h-[360px] object-cover"/>
<div className="absolute inset-0 bg-black/30 grid place-items-center">
<h2 className="text-2xl md:text-4xl text-white font-bold animate__animated animate__fadeInDown">{s.caption}</h2>
</div>
</div>
</SwiperSlide>
))}
</Swiper>
</div>
);
}