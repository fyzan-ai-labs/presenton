import React from 'react';
import * as z from "zod";
import { ImageSchema, IconSchema } from '@/presentation-templates/defaultSchemes';

export const layoutId = 'intel-feature-highlight-slide';
export const layoutName = 'Intel Feature Highlight';
export const layoutDescription = 'Showcase key features with icon, title, description, and supporting image';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Next-Gen Processing Power').meta({
        description: "Feature title",
    }),
    description: z.string().min(10).max(250).default('Experience unprecedented performance with our latest processor architecture. Built on advanced 7nm technology, delivering 40% faster computing speeds while reducing power consumption by 30%.').meta({
        description: "Feature description",
    }),
    icon: IconSchema.default({
        __icon_url__: '/static/icons/placeholder.png',
        __icon_query__: 'processor chip technology'
    }).meta({
        description: "Icon representing the feature",
    }),
    image: ImageSchema.default({
        __image_url__: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
        __image_prompt__: 'Close-up of modern computer processor and circuit board technology'
    }).meta({
        description: "Supporting image for the feature",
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
                            {/* Blue Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
                        </div>
                    </div>

                    {/* Right Section - Content */}
                    <div className="flex-1 flex flex-col justify-center space-y-6">
                        {/* Icon */}
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                            <img
                                src={data?.icon?.__icon_url__ || ''}
                                alt={data?.icon?.__icon_query__ || ''}
                                className="w-12 h-12 object-contain brightness-0 invert"
                            />
                        </div>

                        {/* Title */}
                        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                            {data?.title || 'Next-Gen Processing Power'}
                        </h1>

                        {/* Accent Line */}
                        <div className="w-16 h-1 bg-blue-600"></div>

                        {/* Description */}
                        <p className="text-lg lg:text-xl text-gray-700 leading-relaxed">
                            {data?.description || 'Experience unprecedented performance with our latest processor architecture. Built on advanced 7nm technology, delivering 40% faster computing speeds while reducing power consumption by 30%.'}
                        </p>

                        {/* Intel Branding */}
                        <div className="pt-4">
                            <span className="text-blue-600 font-bold text-base tracking-wider">
                                INTEL
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
