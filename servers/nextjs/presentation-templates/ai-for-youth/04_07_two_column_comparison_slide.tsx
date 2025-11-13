import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-two-column-comparison-slide';
export const layoutName = 'AI For Youth Two Column Comparison';
export const layoutDescription = 'A slide with transition theme background, section heading, subsection heading, and two-column layout comparing two concepts side by side with titles, descriptions, and optional images. This is a section content slide for comparisons. Use for: Comparing options, contrasting approaches, versus comparisons, pros/cons, alternative solutions.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Traditional ML vs Deep Learning').meta({
        description: "Main title of the slide",
    }),
    leftColumn: z.object({
        heading: z.string().min(3).max(40).meta({
            description: "Heading for left column",
        }),
        points: z.array(z.string().min(5).max(100)).min(3).max(5).meta({
            description: "Key points for left column",
        }),
    }).default({
        heading: 'Traditional Machine Learning',
        points: [
            'Requires manual feature engineering by experts',
            'Works well with smaller, structured datasets',
            'Limited ability to handle complex patterns',
            'Simpler models with fewer parameters'
        ]
    }).meta({
        description: "Content for left column",
    }),
    rightColumn: z.object({
        heading: z.string().min(3).max(40).meta({
            description: "Heading for right column",
        }),
        points: z.array(z.string().min(5).max(100)).min(3).max(5).meta({
            description: "Key points for right column",
        }),
    }).default({
        heading: 'Deep Learning',
        points: [
            'Automatically learns features from raw data',
            'Excels with large, unstructured datasets',
            'Handles complex patterns and representations',
            'Multi-layer networks with millions of parameters'
        ]
    }).meta({
        description: "Content for right column",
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
                <div className="h-full flex flex-col p-12 lg:p-16">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'Traditional ML vs Deep Learning'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-4"></div>
                    </div>

                    {/* Two Column Comparison */}
                    <div className="flex-1 flex gap-8">
                        {/* Left Column */}
                        <div className="flex-1 bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
                            <h2 className="font-intel-light text-lg font-semibold text-gray-700 mb-6 pb-3 border-b-2 border-gray-300">
                                {data?.leftColumn?.heading || 'Traditional Machine Learning'}
                            </h2>
                            <ul className="space-y-4">
                                {data?.leftColumn?.points && data.leftColumn.points.length > 0 ? (
                                    data.leftColumn.points.map((point, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <div className="flex-shrink-0 w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center mt-1">
                                                <span className="text-white text-xs font-bold">✓</span>
                                            </div>
                                            <span className="font-intel-regular text-base text-gray-700 leading-relaxed">
                                                {point}
                                            </span>
                                        </li>
                                    ))
                                ) : null}
                            </ul>
                        </div>

                        {/* Right Column - Highlighted with transition theme colors */}
                        <div className="flex-1 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6 border-2 border-red-200 shadow-lg">
                            <h2 className="font-intel-light text-lg font-semibold text-[#C81326] mb-6 pb-3 border-b-2 border-red-300">
                                {data?.rightColumn?.heading || 'Deep Learning'}
                            </h2>
                            <ul className="space-y-4">
                                {data?.rightColumn?.points && data.rightColumn.points.length > 0 ? (
                                    data.rightColumn.points.map((point, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <div className="flex-shrink-0 w-6 h-6 bg-[#C81326] rounded-full flex items-center justify-center mt-1">
                                                <span className="text-white text-xs font-bold">✓</span>
                                            </div>
                                            <span className="font-intel-regular text-base text-gray-800 leading-relaxed">
                                                {point}
                                            </span>
                                        </li>
                                    ))
                                ) : null}
                            </ul>
                        </div>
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
