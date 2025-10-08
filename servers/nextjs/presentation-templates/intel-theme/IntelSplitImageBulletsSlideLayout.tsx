import React from 'react';
import * as z from "zod";
import { ImageSchema } from '@/presentation-templates/defaultSchemes';

export const layoutId = 'intel-split-image-bullets-slide';
export const layoutName = 'Intel Split Image & Bullets';
export const layoutDescription = 'Split layout with large image on one side and bullet points on the other';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Advanced Features').meta({
        description: "Main title of the slide",
    }),
    image: ImageSchema.default({
        __image_url__: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
        __image_prompt__: 'Modern data center with server racks and blue lighting'
    }).meta({
        description: "Large feature image",
    }),
    bullets: z.array(z.string().min(10).max(120)).min(4).max(6).default([
        'Unprecedented parallel processing with multi-core architecture',
        'Advanced AI acceleration for machine learning workloads',
        'Hardware-level security with built-in encryption',
        'Energy-efficient design reducing power consumption by 30%',
        'Seamless integration with cloud infrastructure',
        'Real-time performance monitoring and optimization'
    ]).meta({
        description: "List of key bullet points",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
            <div className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>
                <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-blue-600 to-cyan-500"></div>
                <div className="h-full flex">
                    <div className="w-1/2 relative">
                        <img src={data?.image?.__image_url__ || ''} alt={data?.image?.__image_prompt__ || ''} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-blue-900/20"></div>
                    </div>
                    <div className="w-1/2 flex flex-col justify-center p-12">
                        <h1 className="text-4xl font-bold text-gray-900 mb-6">{data?.title || 'Advanced Features'}</h1>
                        <div className="w-20 h-1 bg-blue-600 mb-8"></div>
                        <ul className="space-y-4">
                            {data?.bullets && data.bullets.map((bullet, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center mt-1">
                                        <span className="text-white text-xs font-bold">✓</span>
                                    </div>
                                    <span className="text-base text-gray-700 leading-relaxed">{bullet}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-8"><span className="text-blue-600 font-bold text-base tracking-wider">INTEL</span></div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
