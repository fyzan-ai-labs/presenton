import React from 'react';
import * as z from "zod";
import { ImageSchema } from '@/presentation-templates/defaultSchemes';
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-real-world-applications-slide';
export const layoutName = 'AI For Youth Real-World Applications';
export const layoutDescription = 'A slide with transition theme background, section heading, and grid of real-world application cards with icons and descriptions. This is an educational content slide for showing practical applications. Use for: Use cases, applications, real-world examples, industry applications, practical implementations, where technology is used.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Deep Learning in Action').meta({
        description: "Main title of the slide",
    }),
    subtitle: z.string().min(10).max(150).default('Real-world applications transforming industries').meta({
        description: "Subtitle providing context",
    }),
    applications: z.array(z.object({
        title: z.string().min(3).max(50).meta({
            description: "Application title",
        }),
        description: z.string().min(10).max(120).meta({
            description: "Brief description of the application",
        }),
        image: ImageSchema.optional().meta({
            description: "Optional image for the application",
        }),
    })).min(4).max(6).default([
        {
            title: 'Medical Diagnosis',
            description: 'AI systems detect diseases from medical images with accuracy matching expert radiologists'
        },
        {
            title: 'Autonomous Vehicles',
            description: 'Self-driving cars use deep learning to recognize objects, pedestrians, and navigate safely'
        },
        {
            title: 'Natural Language Processing',
            description: 'Chatbots and virtual assistants understand and respond to human language naturally'
        },
        {
            title: 'Facial Recognition',
            description: 'Security systems and smartphones use CNNs to identify and authenticate individuals'
        },
        {
            title: 'Recommendation Systems',
            description: 'Streaming platforms suggest content based on user preferences and viewing patterns'
        },
        {
            title: 'Climate Modeling',
            description: 'Deep learning predicts weather patterns and climate change impacts with high precision'
        }
    ]).meta({
        description: "List of real-world applications",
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
                <div className="h-full flex flex-col p-12 lg:p-14 pr-20 pb-20">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'Deep Learning in Action'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-3"></div>
                        <p className="font-intel-regular text-base text-gray-600 mt-4">
                            {data?.subtitle || 'Real-world applications transforming industries'}
                        </p>
                    </div>

                    {/* Applications Grid */}
                    <div className="flex-1 grid grid-cols-3 gap-4">
                        {data?.applications && data.applications.length > 0 ? (
                            data.applications.map((app, index) => (
                                <div 
                                    key={index} 
                                    className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-4 border-2 border-red-100 shadow-md flex flex-col"
                                >
                                    {/* Icon/Image Area */}
                                    <div className="mb-3 flex items-center justify-center">
                                        {app.image?.__image_url__ ? (
                                            <img
                                                src={app.image.__image_url__}
                                                alt={app.image?.__image_query__ || ''}
                                                className="w-12 h-12 object-contain"
                                            />
                                        ) : (
                                            <div className="w-12 h-12 bg-[#C81326] rounded-full flex items-center justify-center">
                                                <span className="text-white font-bold text-lg">{index + 1}</span>
                                            </div>
                                        )}
                                    </div>
                                    
                                    {/* Title */}
                                    <h3 className="font-intel-light text-lg font-semibold text-[#C81326] mb-2 text-center">
                                        {app.title}
                                    </h3>
                                    
                                    {/* Description */}
                                    <p className="font-intel-regular text-base text-gray-700 leading-snug text-center">
                                        {app.description}
                                    </p>
                                </div>
                            ))
                        ) : null}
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
