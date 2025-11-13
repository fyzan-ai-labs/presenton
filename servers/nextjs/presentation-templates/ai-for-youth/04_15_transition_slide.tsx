import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-transition-slide';
export const layoutName = 'AI For Youth Transition Slide';
export const layoutDescription = 'A slide with red border frame and minimal text, serving as a visual divider between major content areas. This is a transition slide for creating breaks in content flow. Use for: Section dividers, topic transitions, visual breaks, bridging content, pacing presentations.';

export const Schema = z.object({
  transitionText: z
    .string()
    .min(10)
    .max(120)
    .default('Next Section: AI Applications in Education')
    .meta({
      description: 'The main transition or bridging text for this divider slide',
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent: React.FC<{ data: Partial<SchemaType> }> = ({ data }) => {
  return (
    <>
      <IntelFonts />
      <div 
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden"
      >
        {/* Red Border Frame - 48px on all sides */}
        <div className="absolute top-0 left-0 right-0 h-12 bg-[#C81326]"></div>
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
        <div className="absolute top-0 bottom-0 left-0 w-12 bg-[#C81326]"></div>
        <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>

        {/* Main Content Area - Centered Text */}
        <div className="h-full flex items-center justify-center px-24 py-16">
          <div className="flex items-start gap-6 max-w-4xl">
            {/* Bullet Point */}
            <div 
              className="flex-shrink-0 w-6 h-6 rounded-full mt-2"
              style={{ background: '#C81326' }}
            />
            
            {/* Transition Text */}
            <h1 
              className="font-intel-light text-5xl font-bold leading-tight"
              style={{ color: '#C81326' }}
            >
              {data.transitionText || 'Next Section: AI Applications in Education'}
            </h1>
          </div>
        </div>
        
        {/* Logo - Inside bottom red strip, before the pink square */}
        <div 
          className="absolute bottom-0 right-12 h-12 flex items-center justify-center pr-2"
          style={{ zIndex: 10 }}
        >
          <img 
            src={typeof intelLogo === 'string' ? intelLogo : intelLogo.src} 
            alt="Intel Logo" 
            className="h-10 w-auto object-contain"
          />
        </div>

        {/* Pink Square - Bottom Right Corner (48px x 48px) */}
        <div 
          className="absolute bottom-0 right-0 w-12 h-12"
          style={{ background: '#FF5662', zIndex: 5 }}
        />
      </div>
    </>
  );
};

export default SlideComponent;
