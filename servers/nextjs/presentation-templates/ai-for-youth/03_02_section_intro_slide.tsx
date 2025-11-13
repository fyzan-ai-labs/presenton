import React from 'react';
import * as z from "zod";
import introBg from './branding/intro-slide-bg.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-content-section-intro-slide';
export const layoutName = 'AI For Youth Content Section Introduction';
export const layoutDescription = 'Section transition and navigation slide with student studying background. Marks the beginning of a new major section by highlighting the current section among all module sections. Shows girl with laptop image as full background. Best for: Section breaks, topic transitions, navigation between major content areas.';

export const Schema = z.object({
    currentSectionTitle: z.string().min(5).max(100).default("Convolutional Neural Networks").meta({
        description: "Title of the current section being introduced",
    }),
    sections: z.array(z.string().min(5).max(150)).min(1).max(6).default([
        '1. Introduction to Neural Networks',
        '2. Convolutional Neural Networks (CNNs)', 
        '3. Recurrent Neural Networks (RNNs)'
    ]).meta({
        description: "List of all sections in the module",
    }),
    currentSectionIndex: z.number().min(0).max(5).default(0).meta({
        description: "Index of the current section being highlighted (0-based)",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    const currentIndex = data?.currentSectionIndex ?? 0;
    
    return (
        <>
            <IntelFonts />
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
            >
                {/* Intro Slide Background */}
                <img 
                    src={typeof introBg === 'string' ? introBg : introBg.src} 
                    alt="Intro Slide Background" 
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Content positioned to start after intro background */}
                <div className="absolute left-0 top-0 w-full h-full flex items-center justify-end pr-12">
                    <div className="w-[35%] flex flex-col space-y-6">
                        {/* Section Title */}
                        <div>
                            <h1 className="font-intel-light text-5xl font-bold text-white">
                                {data?.currentSectionTitle || "Convolutional Neural Networks"}
                            </h1>
                        </div>

                        {/* Sections List */}
                        <div>
                            <div className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-lg p-4">
                                <div className="space-y-3">
                                    {data?.sections && data.sections.map((section, index) => (
                                        <div 
                                            key={index}
                                            className={`rounded-md px-3 py-2 transition-all duration-300 ${
                                                index === currentIndex 
                                                    ? 'bg-white text-gray-800 font-semibold shadow-lg' 
                                                    : 'bg-white/20 text-white/70 font-normal'
                                            }`}
                                        >
                                            <p className="font-intel-regular text-base leading-tight">
                                                {section}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
