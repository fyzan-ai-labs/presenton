import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-title-description-slide';
export const layoutName = 'AI For Youth Title & Description';
export const layoutDescription = 'A slide with transition theme background, large section title at top, and descriptive paragraph text below. This slide comes after section intro to provide an introduction and overview of the current section. Use for: Section introductions, section overviews, explaining section purpose and scope.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('What is Deep Learning?').meta({
        description: "Main title of the slide",
    }),
    description: z.string().min(10).max(300).default('Deep Learning is a subset of machine learning that uses neural networks with multiple layers to progressively extract higher-level features from raw input. It enables computers to learn from large amounts of data, powering applications from image recognition to natural language processing.').meta({
        description: "Detailed description or main content of the slide",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <IntelFonts />
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden"
            >
                {/* Red Border Frame - 48px only on right and bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
                <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>

                {/* Content */}
                <div className="h-full flex flex-col justify-center items-center p-12 lg:p-20">
                    <div className="max-w-4xl text-center space-y-8">
                        {/* Title */}
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'What is Deep Learning?'}
                        </h1>

                        {/* Accent Line */}
                        <div className="w-24 h-1 bg-[#FF5662] mx-auto"></div>

                        {/* Description */}
                        <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                            {data?.description || 'Deep Learning is a subset of machine learning that uses neural networks with multiple layers to progressively extract higher-level features from raw input. It enables computers to learn from large amounts of data, powering applications from image recognition to natural language processing.'}
                        </p>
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
