import React from 'react';
import * as z from "zod";
import introBg from './branding/intro-slide-bg.png';

export const layoutId = 'ai-for-youth-intro-slide';
export const layoutName = 'AI For Youth Intro Slide';
export const layoutDescription = 'Introduction slide with full background image, AI for Youth text and module name';

export const Schema = z.object({
    moduleName: z.string().min(3).max(100).default('[Enter Module Name]').meta({
        description: "Module name to display below AI for Youth text",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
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
                    src={typeof introBg === 'string' ? introBg : introBg.src} 
                    alt="Intro Background" 
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Content Overlay - Fixed to right side only */}
                <div className="absolute top-0 right-0 bottom-0 w-[45%] flex items-center justify-center">
                    <div className="text-left px-12">
                        <h1 className="text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
                            AI for<br />Youth
                        </h1>
                        <p className="text-xl lg:text-2xl text-white font-light">
                            {data?.moduleName || '[Enter Module Name]'}
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
