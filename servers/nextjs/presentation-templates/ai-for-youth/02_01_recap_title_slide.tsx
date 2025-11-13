import React from 'react';
import * as z from "zod";
import recapBg from './branding/girl-laptop-bg.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-recap-title-slide';
export const layoutName = 'AI For Youth Recap Title';
export const layoutDescription = 'A slide with full background image and recap title text overlay. This slide comes after the legal disclaimer to introduce the recap section with a heading. Use for: Recap section header, introducing review of previous module content, third slide position.';

export const Schema = z.object({
    // No schema needed - just displays "Recap" title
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
                    src={typeof recapBg === 'string' ? recapBg : recapBg.src} 
                    alt="Recap Background" 
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Recap Title - Left side with 50px gap */}
                <div className="absolute inset-0 flex items-center justify-end" style={{ paddingRight: '200px' }}>
                    <h1 className="font-intel-light text-5xl font-bold text-white">
                        Recap
                    </h1>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
