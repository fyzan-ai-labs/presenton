import React from 'react';
import * as z from "zod";
import recapBg from './branding/recap-slide-bg.png';

export const layoutId = 'ai-for-youth-recap-slide';
export const layoutName = 'AI For Youth Recap Slide';
export const layoutDescription = 'Recap slide with background image and list of previous module sections';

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
                    src={typeof recapBg === 'string' ? recapBg : recapBg.src} 
                    alt="Recap Background" 
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col p-16">
                    {/* Recap Title */}
                    <h1 className="text-6xl font-bold text-white mb-12">
                        Recap
                    </h1>

                    {/* Sections List */}
                    <div className="flex-1 flex flex-col justify-center space-y-4 max-w-2xl">
                        {data?.sections && data.sections.map((section, index) => (
                            <div 
                                key={index} 
                                className="bg-white/90 backdrop-blur-sm border-4 border-white rounded-lg px-6 py-4 shadow-lg"
                            >
                                <p className="text-xl font-medium text-gray-800">
                                    {section}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
