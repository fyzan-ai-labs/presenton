import React from 'react';
import * as z from "zod";
import { ImageSchema } from '@/presentation-templates/defaultSchemes';

export const layoutId = 'intel-image-showcase-slide';
export const layoutName = 'Intel Image Showcase';
export const layoutDescription = 'Showcase multiple images with titles in a grid layout';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Our Innovation Labs').meta({
        description: "Main title of the slide",
    }),
    subtitle: z.string().min(5).max(100).default('State-of-the-art facilities driving technological breakthroughs').meta({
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
                __image_url__: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600',
                __image_prompt__: 'Modern technology research laboratory with advanced equipment'
            },
            caption: 'Advanced Research Facility'
        },
        {
            image: {
                __image_url__: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600',
                __image_prompt__: 'Computer chip manufacturing clean room'
            },
            caption: 'Semiconductor Manufacturing'
        },
        {
            image: {
                __image_url__: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600',
                __image_prompt__: 'Data center server room with blue lights'
            },
            caption: 'High-Performance Computing'
        },
        {
            image: {
                __image_url__: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600',
                __image_prompt__: 'Engineers testing AI and machine learning systems'
            },
            caption: 'AI Innovation Center'
        }
    ]).meta({
        description: "Images to showcase",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
                rel="stylesheet"
            />
            
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden"
                style={{
                    fontFamily: 'Inter, sans-serif'
                }}
            >
                {/* Intel Blue Header Bar */}
                <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-blue-600 to-cyan-500"></div>

                {/* Content */}
                <div className="h-full flex flex-col p-12 lg:p-16">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                            {data?.title || 'Our Innovation Labs'}
                        </h1>
                        <div className="w-24 h-1 bg-blue-600 mt-4 mb-3"></div>
                        <p className="text-lg text-gray-600">
                            {data?.subtitle || 'State-of-the-art facilities driving technological breakthroughs'}
                        </p>
                    </div>

                    {/* Image Grid */}
                    <div className="flex-1 grid grid-cols-2 gap-6">
                        {data?.images && data.images.length > 0 ? (
                            data.images.map((item, index) => (
                                <div key={index} className="relative group overflow-hidden rounded-xl shadow-lg">
                                    {/* Image */}
                                    <img
                                        src={item.image?.__image_url__ || ''}
                                        alt={item.image?.__image_prompt__ || item.caption || ''}
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/40 to-transparent"></div>
                                    
                                    {/* Caption */}
                                    <div className="absolute bottom-0 left-0 right-0 p-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-1 h-8 bg-cyan-400"></div>
                                            <h3 className="text-xl font-bold text-white">
                                                {item.caption}
                                            </h3>
                                        </div>
                                    </div>

                                    {/* Index Badge */}
                                    <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/40">
                                        <span className="text-white font-bold text-lg">
                                            {index + 1}
                                        </span>
                                    </div>
                                </div>
                            ))
                        ) : null}
                    </div>

                    {/* Footer Branding */}
                    <div className="mt-6">
                        <span className="text-blue-600 font-bold text-base tracking-wider">
                            INTEL
                        </span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
