// components/TestimonialsSwiper.tsx
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface Testimonial {
  text: string;
  name: string;
  role: string;
  image: string;
}

interface TestimonialsSwiperProps {
  testimonials: Testimonial[];
}

export default function TestimonialsSwiper({ testimonials }: TestimonialsSwiperProps) {
  return (
    <section
      id="testimonials"
      className="relative py-6 md:py-10 bg-white new-container"
      aria-labelledby="testimonials-heading"
    >
      <h2 id="testimonials-heading" className="sr-only">
        Client Testimonials
      </h2>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ 
          clickable: true,
          el: '.custom-pagination-testimonials'
        }}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        loop
        className="pb-12"
      >
        {testimonials.map(({ text, name, role, image }, i) => (
          <SwiperSlide key={i}>
            <figure className="text-center px-4">
              <blockquote className="text-lg leading-7 mb-4 lg:w-4/6 lg:mx-auto font-semibold">
                “{text}”
              </blockquote>
              <div className="flex justify-center mb-4">
                <Image
                  src={image}
                  alt={`${name} - ${role}`}
                  width={64}
                  height={64}
                  className="rounded-full w-16 h-16 object-cover"
                  priority={i === 0} // only first image loads eagerly
                />
              </div>
              <figcaption className="">
                <div className="text-lg font-medium">{name}</div>
                <div className="text-sm text-gray-500">{role}</div>
              </figcaption>
            </figure>
          </SwiperSlide>
        ))}

        {/* Custom Navigation */}
        <div className="custom-next !hidden lg:!flex absolute top-1/2 right-0 -translate-y-1/2 z-10 cursor-pointer">
          <Image src="/icons/arrow-next.svg" alt="Next testimonial" width={32} height={32} />
        </div>
        <div className="custom-prev !hidden lg:!flex absolute top-1/2 left-0 -translate-y-1/2 z-10 cursor-pointer">
          <Image src="/icons/arrow-prev.svg" alt="Previous testimonial" width={32} height={32} />
        </div>
      </Swiper>
      
      {/* Custom Pagination Dots */}
      <div className="custom-pagination-testimonials flex justify-center mt-6 space-x-2"></div>
    </section>
  );
}
