import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';

export const layoutId = 'ai-for-youth-content-text-image-slide';
export const layoutName = 'AI For Youth Content Text + Image Slide';
export const layoutDescription = 'Balanced text and visual content slide. Split layout: left side presents bullet points with section/subsection titles, right side shows supporting image with citation. White background with red accent borders. Best for: Visual explanations, diagrams, illustrated concepts, examples with imagery, processes with visuals, comparisons, demonstrations.';

export const Schema = z.object({
    sectionTitle: z.string().min(5).max(100).default("Enter Title of Current Major Section").meta({
        description: "Title of the current major section",
    }),
    subsectionTitle: z.string().min(5).max(100).default("Enter Sub-Heading Title").meta({
        description: "Title of the current subsection",
    }),
    bulletPoints: z.array(z.string().min(5).max(200)).min(1).max(5).default([
        "Sentence 1",
        "Sentence 2",
        "Sentence 3..."
    ]).meta({
        description: "List of bullet points for the content",
    }),
    image: z.string().optional().meta({
        description: "URL or path to the main content image",
    }),
    imageCaption: z.string().min(5).max(200).default("Enter Image Reference/citations in APA format- should be in single line").meta({
        description: "Image caption or citation in APA format",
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
                <div className="px-12 py-16 pr-24 pb-20 h-full flex flex-col">
                    {/* Section Title */}
                    <div className="mb-6">
                        <h1 className="text-4xl font-light text-gray-800 font-intel-text leading-tight">
                            {data?.sectionTitle || "Enter Title of Current Major Section"}
                        </h1>
                    </div>

                    {/* Subsection Title */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-light text-red-600 font-intel-text">
                            {data?.subsectionTitle || "Enter Sub-Heading Title"}
                        </h2>
                    </div>

                    {/* Content Layout: Left side text, Right side image */}
                    <div className="flex-1 flex gap-12">
                        {/* Left side - Bullet Points */}
                        <div className="w-1/2">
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

                        {/* Right side - Image */}
                        <div className="w-1/2 flex flex-col">
                            {/* Image Container */}
                            <div className="flex-1 mb-4">
                                <div className="w-full h-80 bg-black rounded-lg flex items-center justify-center overflow-hidden">
                                    {data?.image ? (
                                        <img 
                                            src={data.image} 
                                            alt="Content image"
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="text-center p-6">
                                            <div className="w-16 h-16 bg-gray-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                                                <div className="w-8 h-8 border-2 border-gray-400 rounded"></div>
                                            </div>
                                            <p className="text-gray-400 text-sm">Content Image</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Image Caption - Bottom */}
                    <div className="mt-4">
                        <p className="text-sm text-gray-600 font-intel-text text-center">
                            {data?.imageCaption || "Enter Image Reference/citations in APA format- should be in single line"}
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
