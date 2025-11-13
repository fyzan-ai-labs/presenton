import React from "react";
import * as z from "zod";
import outroSlide from './branding/outro-slide.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "intel-course-closing-slide";
export const layoutName = "Course Closing Slide";
export const layoutDescription = "LAST SLIDE ONLY: Use this as the final closing slide to end your presentation. This slide MUST be the last slide in any educational presentation. It provides a clean, professional conclusion. DO NOT use any other slide type for conclusions or endings.";

const closingSlideSchema = z.object({
  showImage: z.boolean().default(true).meta({
    description: "Display the outro background image",
  }),
});

export const Schema = closingSlideSchema;
export type ClosingSlideData = z.infer<typeof closingSlideSchema>;

interface ClosingSlideLayoutProps {
  data?: Partial<ClosingSlideData>;
}

const ClosingSlide: React.FC<ClosingSlideLayoutProps> = ({ data: slideData }) => {
  return (
    <>
      <IntelFonts />
      
      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
      >
        {/* Full Outro Image */}
        <img 
          src={typeof outroSlide === 'string' ? outroSlide : outroSlide.src} 
          alt="Outro Slide" 
          className="w-full h-full object-cover"
        />
      </div>
    </>
  );
};

export default ClosingSlide;
