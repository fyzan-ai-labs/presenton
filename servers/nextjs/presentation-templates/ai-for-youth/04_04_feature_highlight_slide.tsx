import React from 'react';
import * as z from "zod";
import { ImageSchema, IconSchema } from '@/presentation-templates/defaultSchemes';
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-feature-highlight-slide';
export const layoutName = 'AI For Youth Feature Highlight';
export const layoutDescription = 'A slide with transition theme background, section heading, subsection heading, feature icon, feature title, descriptive text, and supporting image. This is a section content slide for showcasing specific features. Use for: Feature highlights, product capabilities, key functionalities, detailed feature explanations.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('AI Learning Platform').meta({
        description: "Feature title",
    }),
    description: z.string().min(10).max(250).default('Our cutting-edge AI learning platform provides students with interactive tools and real-world projects to develop essential skills for the future. Built with the latest educational technology, it offers personalized learning paths and instant feedback.').meta({
        description: "Feature description",
    }),
    icon: IconSchema.default({
        __icon_url__: '/static/icons/placeholder.png',
        __icon_query__: 'ai education technology'
    }).meta({
        description: "Icon representing the feature",
    }),
    image: ImageSchema.default({
        __image_url__: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
        __image_prompt__: 'Students working with AI educational platform'
    }).meta({
        description: "Supporting image for the feature",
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

                {/* Main Content */}
                <div className="h-full flex p-12 lg:p-16 gap-8">
                    {/* Left Section - Image */}
                    <div className="flex-1 flex items-center justify-center">
                        <div className="relative w-full h-full max-h-[500px] rounded-xl overflow-hidden shadow-xl">
                            <img
                                src={data?.image?.__image_url__ || ''}
                                alt={data?.image?.__image_prompt__ || data?.title || ''}
                                className="w-full h-full object-cover"
                            />
                            {/* Red Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-red-900/20 to-transparent"></div>
                        </div>
                    </div>

                    {/* Right Section - Content */}
                    <div className="flex-1 flex flex-col justify-center space-y-6">
                        {/* Icon */}
                        <div className="w-20 h-20 bg-[#C81326] rounded-2xl flex items-center justify-center shadow-lg">
                            {data?.icon?.__icon_url__ ? (
                                <img
                                    src={data.icon.__icon_url__}
                                    alt={data?.icon?.__icon_query__ || ''}
                                    className="w-12 h-12 object-contain brightness-0 invert"
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                    }}
                                />
                            ) : (
                                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            )}
                        </div>

                        {/* Title */}
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'AI Learning Platform'}
                        </h1>

                        {/* Accent Line */}
                        <div className="w-16 h-1 bg-[#FF5662]"></div>

                        {/* Description */}
                        <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                            {data?.description || 'Our cutting-edge AI learning platform provides students with interactive tools and real-world projects to develop essential skills for the future. Built with the latest educational technology, it offers personalized learning paths and instant feedback.'}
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
