import React from 'react';
import * as z from "zod";
import recapBg from './branding/recap-slide-bg.png';
import intelLogo from './branding/intel-digital-readiness-logo.png';

export const layoutId = 'ai-for-youth-recap-title-slide';
export const layoutName = 'AI For Youth Recap Title';
export const layoutDescription = 'Recap title slide with gradient background showing only "Recap" text';

export const Schema = z.object({
    // No schema needed - just displays "Recap" title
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

                {/* Recap Title - Fixed to left side */}
                <div className="absolute top-0 left-0 bottom-0 flex items-start justify-start p-16 pt-20">
                    <h1 className="text-7xl lg:text-8xl font-light text-white">
                        Recap
                    </h1>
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
