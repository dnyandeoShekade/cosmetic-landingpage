'use client';

import Image from 'next/image';
import { useState } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const blogPosts = [
  {
    id: 1,
    image: '/insight/insights.png',
    author: 'James Baker',
    date: '21 June 2024',
    title: 'The Latest in Aesthetic Trends and Innovations',
    excerpt:
      'rom groundbreaking procedures to emerging technologies and patient success stories, our blog provides valuable',
  },
  {
    id: 2,
    image: '/insight/insights-1.png',
    author: 'James Baker',
    date: '21 June 2024',
    title: 'The Latest in Aesthetic Trends and Innovations',
    excerpt:
      'rom groundbreaking procedures to emerging technologies and patient success stories, our blog provides valuable',
  },
  {
    id: 3,
    image: '/insight/insights-2.png',
    author: 'James Baker',
    date: '21 June 2024',
    title: 'The Latest in Aesthetic Trends and Innovations',
    excerpt:
      'rom groundbreaking procedures to emerging technologies and patient success stories, our blog provides valuable',
  },
  {
    id: 4,
    image: '/insight/insights-3.png',
    author: 'James Baker',
    date: '21 June 2024',
    title: 'The Latest in Aesthetic Trends and Innovations',
    excerpt:
      'rom groundbreaking procedures to emerging technologies and patient success stories, our blog provides valuable',
  },
 
];

export default function InsightsSection() {
  const [activeTab, setActiveTab] = useState('blogs');

  return (
    <section className="relative bg-[#EDEDED] py-16 md:py-20 lg:py-22 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/bgimage/bg6.jpg"
          alt=""
          fill
          className="object-cover opacity-20"
          quality={90}
        />
      </div>

      {/* Decorative leaves */}
      {/* <div className="absolute left-0 top-20 w-[180px] h-[300px] opacity-30 pointer-events-none z-[5]">
        <Image src="/insights/leaf-left.png" alt="" fill className="object-contain" />
      </div>
      <div className="absolute right-0 top-20 w-[180px] h-[300px] opacity-30 pointer-events-none z-[5]">
        <Image src="/insights/leaf-right.png" alt="" fill className="object-contain" />
      </div> */}

      <div className="max-w-12/12 mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4">
            Explore Our Insights
          </h2>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Dive into our collection of informative videos and engaging blog posts. Here, you'll find a wealth of
            resources designed to provide valuable insights into our procedures
          </p>
        </div>

        {/* Tabs */}
       <div className="flex justify-center gap-0 mb-12">
      <button
        onClick={() => setActiveTab("blogs")}
        className={`px-12 md:px-16 py-3.5 md:py-4 rounded-l-[12px] text-sm md:text-base font-semibold transition-all duration-200 ${
          activeTab === "blogs"
            ? "bg-[#6e381e] text-white shadow-md"
            : "bg-[#E8E4DF] text-[#6B4E3D] hover:bg-[#DDD9D4]"
        }`}
      >
        Blogs
      </button>
      <button
        onClick={() => setActiveTab("videos")}
        className={`px-12 md:px-16 py-3.5 md:py-4 rounded-r-[12px] text-sm md:text-base font-semibold transition-all duration-200 ${
          activeTab === "videos"
            ? "bg-[#6e381e] text-white shadow-md"
            : "bg-[#E8E4DF] text-[#6B4E3D] hover:bg-[#DDD9D4]"
        }`}
      >
        Videos
      </button>
    </div>

        {/* Carousel */}
        <div className="relative">
          <Carousel
            opts={{
              align: 'center',
              loop: true,
              slidesToScroll: 1,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4  mb-3">
              {blogPosts.map((post) => (
                <CarouselItem key={post.id} className="pl-4 basis-[85%] sm:basis-[70%] md:basis-[48%] lg:basis-[40%]">
                  <div className="bg-white rounded-tl-[40px] rounded-br-[40px] overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                    {/* Image */}
                    <div className="relative w-full h-[260px] sm:h-[270px] md:h-[280px]">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover object-center scale-110"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-4 md:p-5 lg:p-5">
                      <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500 mb-2">
                        <span>{post.author}</span>
                        <span>•</span>
                        <span>{post.date}</span>
                      </div>

                      <h3 className="text-lg md:text-xl font-serif font-semibold text-gray-900 mb-2 leading-snug">
                        {post.title}
                      </h3>

                      <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-4">
                        {post.excerpt}{' '}
                        <a
                          href="#"
                          className="text-[#a7de6b] font-semibold  transition-colors"
                        >
                          (Read More)
                        </a>
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Green Progress Line */}
          <div className="mt-10 max-w-10/12 mx-auto">
            <div className="w-full h-[8px] bg-[#E8E4DF] rounded-full overflow-hidden">
              <div className="h-full bg-[#a7de6b] rounded-full w-[40%]" />
            </div>
          </div>
        </div>

       
      </div>
    </section>
  );
}
