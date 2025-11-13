import React from 'react';
import * as z from "zod";
import { ImageSchema } from '@/presentation-templates/defaultSchemes';
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-before-after-slide';
export const layoutName = 'AI For Youth Before/After Comparison';
export const layoutDescription = 'A slide with transition theme background, section heading, subsection heading, and two-column layout showing before and after images with descriptions. This is a section content slide for visual comparisons. Use for: Before/after comparisons, showing transformations, demonstrating change, visual contrasts, improvement showcases.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Learning Transformation').meta({
        description: "Main title of the slide",
    }),
    beforeSection: z.object({
        label: z.string().min(3).max(30).default('Traditional').meta({
            description: "Label for before section",
        }),
        image: ImageSchema.meta({
            description: "Before image",
        }),
        description: z.string().min(10).max(150).default('Students learning through conventional methods with limited technology interaction').meta({
            description: "Before description",
        }),
    }).default({
        label: 'Traditional',
        image: {
            __image_url__: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600',
            __image_prompt__: 'Traditional classroom with textbooks and basic computer'
        },
        description: 'Students learning through conventional methods with limited technology interaction'
    }).meta({
        description: "Before state",
    }),
    afterSection: z.object({
        label: z.string().min(3).max(30).default('AI Enhanced').meta({
            description: "Label for after section",
        }),
        image: ImageSchema.meta({
            description: "After image",
        }),
        description: z.string().min(10).max(150).default('Students engaged with AI tools and interactive learning platforms').meta({
            description: "After description",
        }),
    }).default({
        label: 'AI Enhanced',
        image: {
            __image_url__: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600',
            __image_prompt__: 'Students working with advanced AI technology in modern classroom'
        },
        description: 'Students engaged with AI tools and interactive learning platforms'
    }).meta({
        description: "After state",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <IntelFonts />
            <div className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden">
                {/* Red Border Frame - 48px only on right and bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
                <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>
                
                <div className="h-full flex flex-col p-12 lg:p-16">
                    <div className="mb-8">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326]">{data?.title || 'Learning Transformation'}</h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-4"></div>
                    </div>
                    <div className="flex-1 flex gap-8 items-stretch">
                        <div className="flex-1 flex flex-col">
                            <div className="bg-gray-100 px-4 py-2 rounded-t-xl border-2 border-gray-300">
                                <span className="font-intel-regular text-lg font-semibold text-gray-600">{data?.beforeSection?.label || 'Traditional'}</span>
                            </div>
                            <div className="flex-1 bg-gray-50 border-2 border-t-0 border-gray-300 rounded-b-xl overflow-hidden flex flex-col">
                                <div className="h-64 overflow-hidden">
                                    <img src={data?.beforeSection?.image?.__image_url__ || ''} alt={data?.beforeSection?.image?.__image_prompt__ || ''} className="w-full h-full object-cover grayscale" />
                                </div>
                                <div className="flex-1 p-6 flex items-center">
                                    <p className="font-intel-regular text-base text-gray-700 leading-relaxed">{data?.beforeSection?.description}</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <div className="w-12 h-12 bg-[#C81326] rounded-full flex items-center justify-center shadow-lg">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col">
                            <div className="bg-[#C81326] px-4 py-2 rounded-t-xl">
                                <span className="font-intel-light text-lg font-semibold text-white">{data?.afterSection?.label || 'AI Enhanced'}</span>
                            </div>
                            <div className="flex-1 bg-gradient-to-br from-red-50 to-pink-50 border-2 border-t-0 border-red-200 rounded-b-xl overflow-hidden flex flex-col shadow-lg">
                                <div className="h-64 overflow-hidden">
                                    <img src={data?.afterSection?.image?.__image_url__ || ''} alt={data?.afterSection?.image?.__image_prompt__ || ''} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 p-6 flex items-center">
                                    <p className="font-intel-regular text-base text-gray-800 leading-relaxed">{data?.afterSection?.description}</p>
                                </div>
                            </div>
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
