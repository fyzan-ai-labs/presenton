import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';

export const layoutId = 'ai-for-youth-content-text-slide';
export const layoutName = 'AI For Youth Content Text Slide';
export const layoutDescription = 'Text-focused content slide with hierarchical structure. Presents section title, subsection heading, and bullet points for detailed explanations. Clean white background with red accent borders (right and bottom). Best for: Concept explanations, detailed information, lists, key points, text-heavy content, definitions, instructions.';

export const Schema = z.object({
    sectionTitle: z.string().min(5).max(100).default("Enter Title of Current Major Section").meta({
        description: "Title of the current major section",
    }),
    subsectionTitle: z.string().min(5).max(100).default("Enter Sub-Section Title").meta({
        description: "Title of the current subsection",
    }),
    bulletPoints: z.array(z.string().min(10).max(300)).min(1).max(8).default([
        "Fill in the information for each slide.",
        "Create as many slides as necessary for each sub-section.",
        "For different standard slide formats, please copy slides from the master slide deck found here.",
        "Try using many different slide formats and double-check that you are following the formatting guidelines.",
        "Integrate as many visual aspects as possible."
    ]).meta({
        description: "List of bullet points for the content",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden font-intel-text bg-white"
            >
                {/* Red Border Frame - 48px only on right and bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
                <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>

                {/* Main content area */}
                <div className="px-12 py-16 pr-24 pb-20">
                    {/* Section Title */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-light text-red-600 font-intel-text leading-tight">
                            {data?.sectionTitle || "Enter Title of Current Major Section"}
                        </h1>
                    </div>

                    {/* Subsection Title */}
                    <div className="mb-12">
                        <h2 className="text-2xl font-light text-red-600 font-intel-text">
                            {data?.subsectionTitle || "Enter Sub-Section Title"}
                        </h2>
                    </div>

                    {/* Bullet Points */}
                    <div className="space-y-6">
                        {data?.bulletPoints && data.bulletPoints.map((point, index) => (
                            <div key={index} className="flex items-start">
                                <div className="w-2 h-2 bg-gray-800 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                                <p className="text-lg text-gray-800 font-intel-text leading-relaxed">
                                    {point}
                                </p>
                            </div>
                        ))}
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
