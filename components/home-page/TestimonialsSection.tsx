"use client";

import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonials = [
  {
    rating: 4,
    text: "I recently invested in this farmland. The process was hassle-free, and the team was approachable and supportive. The property is peaceful yet well-connected, excellently maintained, and offered at competitive rates—great value for money. Highly recommend!",
    name: "Murali H",
    position: "Happy Client",
  },
  {
    rating: 5,
    text: "From the initial consultation to purchase, the entire process was seamless. The luxury farm plots here are some of the best near Bangalore!",
    name: "Prakash Kumar",
    position: "Happy Client",
  },
  {
    rating: 4,
    text: "If you're looking for a blend of countryside living and luxury, Delight Eco Farms is the place. The plots are perfect for relaxation and future growth.",
    name: "Raghavendra Prakash Rao",
    position: "Happy Client",
  },
  {
    rating: 5,
    text: "I am thrilled with my purchase at Bellevue Farms. The location is convenient with a scenic drive from the city. The property offers stunning views and is the perfect getaway for my family.",
    name: "Zeena Crasta",
    position: "Happy Client - Entrepreneur",
  },
  {
    rating: 5,
    text: "Owning farmland here has been a dream come true. The breathtaking views and luxurious amenities make it the ideal blend of nature and sophistication—absolutely worth the investment!",
    name: "Krithika K",
    position: "Happy Client",
  },
  {
    rating: 4,
    text: "Buying farmland here has been wonderful. Beautiful views, peaceful surroundings, and a smooth purchase process—I’m really happy with my decision.",
    name: "Vasu Kiran",
    position: "Happy Client",
  },
  {
    rating: 4,
    text: "Delight Eco Farms exceeded my expectations—from the site visit to purchase and now managing it. With its ideal location, I’m very happy with my investment.",
    name: "Vasu Kiran",
    position: "Happy Client",
  },
  {
    rating: 5,
    text: "I had a blissful experience purchasing farmland. The process was smooth, the team supportive, and the property is well-maintained with excellent facilities.",
    name: "Anu Robin",
    position: "Happy Client",
  },
  {
    rating: 5,
    text: "We purchased this farmland last year and the experience has been smooth. The team was professional, the property well-managed, and the scenic drive makes it even better. A fantastic investment!",
    name: "Vivek Jayan",
    position: "Happy Client",
  },
  {
    rating: 5,
    text: "The perfect mix of modern amenities and rural charm! Delight Eco Farms has given me the peaceful getaway I always wanted, just a short drive from Bangalore.",
    name: "Rukmini Karanam",
    position: "Happy Client",
  },
];


export default function TestimonialsSection() {
  useEffect(() => {
    // Optional: preload fonts/icons for SEO
  }, []);

  return (
    <section className=" py-20" id="testimonials-section">
      <div className="container mx-auto">
        {/* Headings */}
        <div className="text-center" data-aos="fade-up">
          <h2 className="text-2xl  mb-4">Our Client&apos;s Testimonial</h2>
          <h3 className="mb-8 text-3xl md:text-4xl text-app-green-1 header-text">
            Voices of Satisfaction &amp; Delight
          </h3>
        </div>

        {/* Swiper Container */}
        <div className="relative ">
          <Swiper
            modules={[Navigation, Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={30}
            loop
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            navigation={{
              nextEl: "#next-testimonial",
              prevEl: "#prev-testimonial",
            }}
            pagination={{ 
              clickable: true,
              el: '.custom-pagination-testimonials-section'
            }}
            className="testimonials-swiper max-w-4xl mx-auto"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <article className="space-y-6">
                  {/* Rating Stars */}
                  <div className="flex justify-start">
                    {Array.from({ length: 5 }, (_, i) => (
                      <span
                        key={i}
                        className={`${
                          i < testimonial.rating
                            ? "text-yellow-400"
                            : "text-gray-200"
                        } text-xl`}
                      >
                        ★
                      </span>
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-gray-500 text-base leading-relaxed font-light">
                    &quot;{testimonial.text}&quot;
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-gray-800 font-medium text-lg">
                        {testimonial.name}
                      </h4>
                      <p className="text-gray-500 text-sm">
                        {testimonial.position}
                      </p>
                    </div>
                    <div className="opacity-10">
                      <svg
                        className="w-12 h-12"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons - Hidden on mobile and tablet, visible on desktop */}
          <button
            id="prev-testimonial"
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center rounded-full border border-gray-300 hover:bg-white transition-colors z-10"
            aria-label="Previous testimonial"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 19l-7-7 7-7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            id="next-testimonial"
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center rounded-full border border-gray-300 hover:bg-white transition-colors z-10"
            aria-label="Next testimonial"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 5l7 7-7 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        
        {/* Custom Pagination Dots */}
        <div className="custom-pagination-testimonials-section flex justify-center mt-6 space-x-2"></div>
      </div>
    </section>
  );
}
