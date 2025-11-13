import React from 'react';
import * as z from "zod";
import activityBg from './branding/plain-bg.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-recap-content-slide';
export const layoutName = 'AI For Youth Recap Content';
export const layoutDescription = 'A slide with transition theme background, section heading, subsection heading, and bullet points for recap content. This slide follows the recap title slide to display key points from previous modules. Use for: Reviewing previous learning, summarizing past content, bullet-point recaps.';

export const Schema = z.object({
    sections: z.array(z.string().min(5).max(150)).min(1).max(6).default([
        '1. Fundamentals of Machine Learning',
        '2. Linear Regression and Classification',
        '3. Decision Trees and Ensemble Methods',
        '4. Introduction to Neural Networks'
    ]).meta({
        description: "List of previous module sections for recap",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <IntelFonts />
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
            >
                {/* Background Image */}
                <img 
                    src={typeof activityBg === 'string' ? activityBg : activityBg.src} 
                    alt="Activity Background" 
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Recap Title - Top left as per reference */}
                <div className="absolute top-16 left-40">
                    <h1 className="font-intel-light text-5xl font-bold text-white">
                        Recap
                    </h1>
                </div>

                {/* Content Boxes - Center-left area as per reference */}
                <div className="absolute inset-0 flex items-center justify-start pl-40 pr-24">
                    <div className="flex flex-col space-y-4 w-full max-w-2xl">
                        {data?.sections && data.sections.map((section, index) => (
                            <div 
                                key={index} 
                                className="bg-white/90 backdrop-blur-sm border-4 border-white rounded-lg px-6 py-4 shadow-lg"
                            >
                                <p className="font-intel-regular text-base text-gray-800 leading-relaxed">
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
