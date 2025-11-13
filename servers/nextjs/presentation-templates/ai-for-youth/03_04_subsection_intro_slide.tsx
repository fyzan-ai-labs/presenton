import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-content-text-slide';
export const layoutName = 'AI For Youth Content Text Slide';
export const layoutDescription = 'A slide with transition theme background, subsection title, and descriptive text. This slide comes after section description to introduce individual subsections within a section. Use for: Subsection introductions, breaking down sections into smaller topics, subsection overviews.';

export const Schema = z.object({
    sectionTitle: z.string().min(5).max(100).default("Convolutional Neural Networks").meta({
        description: "Title of the current major section",
    }),
    subsectionTitle: z.string().min(5).max(100).default("CNN Architecture").meta({
        description: "Title of the current subsection",
    }),
    bulletPoints: z.array(z.string().min(10).max(300)).min(1).max(8).default([
        "Convolutional layers extract spatial features from input images using learnable filters",
        "Pooling layers reduce spatial dimensions while preserving important features",
        "Fully connected layers at the end perform classification based on learned features",
        "Popular architectures include LeNet, AlexNet, VGG, ResNet, and Inception",
        "CNNs excel at image recognition, object detection, and computer vision tasks"
    ]).meta({
        description: "List of bullet points for the content",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <IntelFonts />
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden bg-white"
            >
                {/* Red Border Frame - 48px only on right and bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
                <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>

                {/* Main content area */}
                <div className="px-12 py-16 pr-24 pb-20">
                    {/* Section Title */}
                    <div className="mb-8">
                        <h1 className="font-intel-light text-5xl font-bold text-red-600 leading-tight">
                            {data?.sectionTitle || "Convolutional Neural Networks"}
                        </h1>
                    </div>

                    {/* Subsection Title */}
                    <div className="mb-12">
                        <h2 className="font-intel-light text-lg font-semibold text-red-600">
                            {data?.subsectionTitle || "CNN Architecture"}
                        </h2>
                    </div>

                    {/* Bullet Points */}
                    <div className="space-y-6">
                        {data?.bulletPoints && data.bulletPoints.map((point, index) => (
                            <div key={index} className="flex items-start">
                                <div className="w-2 h-2 bg-gray-800 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                                <p className="font-intel-regular text-base text-gray-800 leading-relaxed">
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
