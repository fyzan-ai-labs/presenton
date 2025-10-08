import React from 'react';
import * as z from "zod";
import { ImageSchema } from '@/presentation-templates/defaultSchemes';

export const layoutId = 'intel-intro-slide';
export const layoutName = 'Intel Intro Slide';
export const layoutDescription = 'Professional introduction slide with Intel blue theme, featuring title, description, and presenter information';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Innovation Unleashed').meta({
        description: "Main title of the presentation",
    }),
    description: z.string().min(10).max(180).default('Empowering tomorrow with cutting-edge technology and breakthrough innovations that transform industries and drive progress forward.').meta({
        description: "Brief description or tagline for the presentation",
    }),
    presenterName: z.string().min(2).max(50).default('Sarah Chen').meta({
        description: "Name of the presenter",
    }),
    presenterTitle: z.string().min(2).max(80).default('Chief Technology Officer').meta({
        description: "Job title or role of the presenter",
    }),
    presentationDate: z.string().min(2).max(50).default('October 2025').meta({
        description: "Date of the presentation",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    const getInitials = (name: string) => {
        return name.split(' ').map(word => word.charAt(0).toUpperCase()).join('').slice(0, 2);
    };

    const presenterInitials = getInitials(data?.presenterName || 'SC');

    return (
        <>
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
                rel="stylesheet"
            />
            
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
                style={{
                    background: 'linear-gradient(135deg, #0071c5 0%, #0054a6 100%)',
                    fontFamily: 'Inter, sans-serif'
                }}
            >
                {/* Intel Blue Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -mr-48 -mt-48"></div>
                    <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full -ml-40 -mb-40"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-between p-12 lg:p-16">
                    {/* Top Section - Logo Area */}
                    <div className="flex items-center">
                        <div className="text-white text-2xl font-bold tracking-wider">
                            INTEL
                        </div>
                    </div>

                    {/* Main Content - Centered */}
                    <div className="flex-1 flex flex-col justify-center space-y-6">
                        <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
                            {data?.title || 'Innovation Unleashed'}
                        </h1>

                        {/* Accent Line */}
                        <div className="w-24 h-1 bg-cyan-400"></div>

                        <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed max-w-3xl">
                            {data?.description || 'Empowering tomorrow with cutting-edge technology and breakthrough innovations that transform industries and drive progress forward.'}
                        </p>
                    </div>

                    {/* Bottom Section - Presenter Info */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center">
                                <span className="font-bold text-xl text-blue-600">
                                    {presenterInitials}
                                </span>
                            </div>
                            
                            <div className="flex flex-col">
                                <span className="text-xl font-semibold text-white">
                                    {data?.presenterName || 'Sarah Chen'}
                                </span>
                                <span className="text-base text-blue-200">
                                    {data?.presenterTitle || 'Chief Technology Officer'}
                                </span>
                            </div>
                        </div>

                        <div className="text-blue-200 text-lg">
                            {data?.presentationDate || 'October 2025'}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
