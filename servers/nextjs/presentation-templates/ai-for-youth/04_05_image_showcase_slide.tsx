import React from 'react';
import * as z from "zod";
import { ImageSchema } from '@/presentation-templates/defaultSchemes';
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-image-showcase-slide';
export const layoutName = 'AI For Youth Image Showcase';
export const layoutDescription = 'A slide with transition theme background, section heading, subsection heading, and grid layout displaying multiple images with individual titles. This is a section content slide for presenting multiple visual examples. Use for: Image galleries, multiple examples, visual collections, showcasing variety, portfolio displays.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('AI For Youth Program').meta({
        description: "Main title of the slide",
    }),
    subtitle: z.string().min(5).max(100).default('Empowering students through hands-on AI education').meta({
        description: "Subtitle or description",
    }),
    images: z.array(z.object({
        image: ImageSchema.meta({
            description: "Image to display",
        }),
        caption: z.string().min(3).max(60).meta({
            description: "Caption for the image",
        }),
    })).min(3).max(4).default([
        {
            image: {
                __image_url__: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600',
                __image_prompt__: 'Students learning AI programming in a modern classroom'
            },
            caption: 'Interactive Learning'
        },
        {
            image: {
                __image_url__: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600',
                __image_prompt__: 'Students working on AI projects with mentors'
            },
            caption: 'Mentorship Sessions'
        },
        {
            image: {
                __image_url__: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600',
                __image_prompt__: 'Students presenting AI solutions to judges'
            },
            caption: 'Project Showcase'
        },
        {
            image: {
                __image_url__: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600',
                __image_prompt__: 'Students collaborating on AI research'
            },
            caption: 'Collaborative Research'
        }
    ]).meta({
        description: "Images to showcase",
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
                <div className="h-full flex flex-col p-12 pb-20 pr-16">
                    {/* Header */}
                    <div className="mb-6">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'AI For Youth Program'}
                        </h1>
                        <div className="w-20 h-1 bg-[#FF5662] mt-3 mb-2"></div>
                        <p className="font-intel-regular text-base text-gray-600">
                            {data?.subtitle || 'Empowering students through hands-on AI education'}
                        </p>
                    </div>

                    {/* Image Grid - 2x2 with proper spacing */}
                    <div className="flex-1 grid grid-cols-2 gap-4 max-h-[480px]">
                        {data?.images && data.images.length > 0 ? (
                            data.images.slice(0, 4).map((item, index) => (
                                <div key={index} className="relative group overflow-hidden rounded-lg shadow-lg border-2 border-red-200 h-full">
                                    {/* Image */}
                                    <img
                                        src={item.image?.__image_url__ || ''}
                                        alt={item.image?.__image_prompt__ || item.caption || ''}
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-red-900/90 via-red-900/40 to-transparent"></div>
                                    
                                    {/* Caption */}
                                    <div className="absolute bottom-0 left-0 right-0 p-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-1 h-6 bg-[#FF5662]"></div>
                                            <h3 className="font-intel-light text-lg font-semibold text-white">
                                                {item.caption}
                                            </h3>
                                        </div>
                                    </div>

                                    {/* Index Badge */}
                                    <div className="absolute top-3 right-3 w-8 h-8 bg-red-500/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-red-300/40">
                                        <span className="text-white font-bold text-sm">
                                            {index + 1}
                                        </span>
                                    </div>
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
