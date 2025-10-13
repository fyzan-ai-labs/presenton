import React from 'react';
import * as z from "zod";
import outroSlide from './branding/outro-slide.png';

export const layoutId = 'ai-for-youth-closing-slide';
export const layoutName = 'AI For Youth Outro Slide';
export const layoutDescription = 'A slide displaying only the full outro background image with no text overlay. This is always the last slide in an AI For Youth module presentation, providing a clean closing. Use for: Module ending, final slide only, presentation closure.';

export const Schema = z.object({
    // No schema needed as this is just an image display
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden font-intel-text"
            >
                {/* Full Outro Image - No Text */}
                <img 
                    src={typeof outroSlide === 'string' ? outroSlide : outroSlide.src} 
                    alt="Outro Slide" 
                    className="w-full h-full object-cover"
                />
            </div>
        </>
    );
};

export default SlideComponent;
