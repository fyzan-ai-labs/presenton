import React from 'react';
import * as z from "zod";
import activityBg from './branding/activity-slide-bg.png';
import intelLogo from './branding/intel-digital-readiness-logo.png';

export const layoutId = 'ai-for-youth-recap-content-slide';
export const layoutName = 'AI For Youth Recap Content';
export const layoutDescription = 'Recap content slide with activity background and list of previous module sections';

export const Schema = z.object({
    sections: z.array(z.string().min(5).max(150)).min(1).max(6).default([
        '1. Previous Module Section 1 Title',
        '2. Previous Module Section 2 Title',
        '3. Previous Module Section 3 Title',
        '4. Previous Module Section 4 Title'
    ]).meta({
        description: "List of previous module sections for recap",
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
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
                style={{
                    fontFamily: 'Inter, sans-serif'
                }}
            >
                {/* Background Image */}
                <img 
                    src={typeof activityBg === 'string' ? activityBg : activityBg.src} 
                    alt="Activity Background" 
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Content Overlay - Fixed to right side only */}
                <div className="absolute top-0 right-0 bottom-0 w-[50%] flex flex-col items-start justify-center p-12 pr-16">
                    {/* Recap Title */}
                    <h1 className="text-6xl lg:text-7xl font-light text-white mb-8">
                        Recap
                    </h1>

                    {/* Sections List */}
                    <div className="flex flex-col space-y-3 w-full">
                        {data?.sections && data.sections.map((section, index) => (
                            <div 
                                key={index} 
                                className="bg-white/90 backdrop-blur-sm border-4 border-white rounded-lg px-5 py-3 shadow-lg"
                            >
                                <p className="text-base font-medium text-gray-800 leading-snug">
                                    {section}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Intel Logo - Bottom Left */}
                <div className="absolute bottom-8 left-8">
                    <img 
                        src={typeof intelLogo === 'string' ? intelLogo : intelLogo.src} 
                        alt="Intel Digital Readiness Logo" 
                        className="h-12 w-auto object-contain"
                    />
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
