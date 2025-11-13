import React from "react";
import * as z from "zod";
import introBg from './branding/intro-slide-bg.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "intel-course-intro-slide";
export const layoutName = "Course Introduction Slide";
export const layoutDescription = "FIRST SLIDE ONLY: Use this as the opening slide to introduce your course or module. Display the main course title and current module name. This slide MUST be the first slide in any educational presentation. Example: 'Introduction to Machine Learning' with 'Module 1: Fundamentals'.";

const introSlideSchema = z.object({
  title: z.string().min(2).max(50).default("Introduction to Machine Learning").meta({
    description: "Main course title - keep it concise (2-6 words max)",
  }),
  moduleName: z.string().min(3).max(80).default("Module 1: Fundamentals and Core Concepts").meta({
    description: "Current module or section name - be specific but concise (max 80 characters)",
  }),
});

export const Schema = introSlideSchema;
export type IntroSlideData = z.infer<typeof introSlideSchema>;

interface IntroSlideLayoutProps {
  data: Partial<IntroSlideData>;
}

const IntroSlide: React.FC<IntroSlideLayoutProps> = ({ data: slideData }) => {
  return (
    <>
      <IntelFonts />
      
      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
      >
        {/* Background Image */}
        <img 
          src={typeof introBg === 'string' ? introBg : introBg.src} 
          alt="Intro Background" 
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Content Overlay - Fixed to right side only */}
        <div className="absolute top-0 right-0 bottom-0 w-[45%] flex items-center justify-center">
          <div className="text-left px-12">
            <h1 className="font-intel-light text-5xl font-bold text-white leading-tight mb-4">
              {slideData?.title || "Introduction to Machine Learning"}
            </h1>
            <p className="font-intel-regular text-lg text-white">
              {slideData?.moduleName || "Module 1: Fundamentals and Core Concepts"}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default IntroSlide;
