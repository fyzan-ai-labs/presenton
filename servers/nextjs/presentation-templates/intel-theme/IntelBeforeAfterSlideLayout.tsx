import React from 'react';
import * as z from "zod";
import { ImageSchema } from '@/presentation-templates/defaultSchemes';

export const layoutId = 'intel-before-after-slide';
export const layoutName = 'Intel Before/After Comparison';
export const layoutDescription = 'Visual before and after comparison with images and descriptions';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Transformation Impact').meta({
        description: "Main title of the slide",
    }),
    beforeSection: z.object({
        label: z.string().min(3).max(30).default('Before').meta({
            description: "Label for before section",
        }),
        image: ImageSchema.meta({
            description: "Before image",
        }),
        description: z.string().min(10).max(150).default('Legacy systems with limited performance and high operational costs').meta({
            description: "Before description",
        }),
    }).default({
        label: 'Before',
        image: {
            __image_url__: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600',
            __image_prompt__: 'Old legacy computer systems and infrastructure'
        },
        description: 'Legacy systems with limited performance and high operational costs'
    }).meta({
        description: "Before state",
    }),
    afterSection: z.object({
        label: z.string().min(3).max(30).default('After').meta({
            description: "Label for after section",
        }),
        image: ImageSchema.meta({
            description: "After image",
        }),
        description: z.string().min(10).max(150).default('Modern Intel-powered infrastructure delivering exceptional performance and efficiency').meta({
            description: "After description",
        }),
    }).default({
        label: 'After',
        image: {
            __image_url__: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600',
            __image_prompt__: 'Modern advanced technology and computing infrastructure'
        },
        description: 'Modern Intel-powered infrastructure delivering exceptional performance and efficiency'
    }).meta({
        description: "After state",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
            <div className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>
                <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-blue-600 to-cyan-500"></div>
                <div className="h-full flex flex-col p-12 lg:p-16">
                    <div className="mb-8">
                        <h1 className="text-5xl font-bold text-gray-900">{data?.title || 'Transformation Impact'}</h1>
                        <div className="w-24 h-1 bg-blue-600 mt-4"></div>
                    </div>
                    <div className="flex-1 flex gap-8 items-stretch">
                        <div className="flex-1 flex flex-col">
                            <div className="bg-gray-100 px-4 py-2 rounded-t-xl border-2 border-gray-300">
                                <span className="text-lg font-bold text-gray-600">{data?.beforeSection?.label || 'Before'}</span>
                            </div>
                            <div className="flex-1 bg-gray-50 border-2 border-t-0 border-gray-300 rounded-b-xl overflow-hidden flex flex-col">
                                <div className="h-64 overflow-hidden">
                                    <img src={data?.beforeSection?.image?.__image_url__ || ''} alt={data?.beforeSection?.image?.__image_prompt__ || ''} className="w-full h-full object-cover grayscale" />
                                </div>
                                <div className="flex-1 p-6 flex items-center">
                                    <p className="text-lg text-gray-700 leading-relaxed">{data?.beforeSection?.description}</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full flex items-center justify-center shadow-lg">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col">
                            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 rounded-t-xl">
                                <span className="text-lg font-bold text-white">{data?.afterSection?.label || 'After'}</span>
                            </div>
                            <div className="flex-1 bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-t-0 border-blue-200 rounded-b-xl overflow-hidden flex flex-col shadow-lg">
                                <div className="h-64 overflow-hidden">
                                    <img src={data?.afterSection?.image?.__image_url__ || ''} alt={data?.afterSection?.image?.__image_prompt__ || ''} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 p-6 flex items-center">
                                    <p className="text-lg text-gray-800 leading-relaxed font-medium">{data?.afterSection?.description}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-6"><span className="text-blue-600 font-bold text-base tracking-wider">INTEL</span></div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
