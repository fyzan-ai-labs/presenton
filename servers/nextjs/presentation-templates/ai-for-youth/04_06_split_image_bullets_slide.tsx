import React from 'react';
import * as z from "zod";
import { ImageSchema } from '@/presentation-templates/defaultSchemes';
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-split-image-bullets-slide';
export const layoutName = 'AI For Youth Split Image & Bullets';
export const layoutDescription = 'A slide with transition theme background, section heading, subsection heading, split layout with large image on one side and bullet points with icons on the other side. This is a section content slide combining visual and text content. Use for: Explained concepts with visuals, illustrated lists, visual explanations, balanced image-text content.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('AI Learning Benefits').meta({
        description: "Main title of the slide",
    }),
    image: ImageSchema.default({
        __image_url__: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
        __image_prompt__: 'Students working with AI technology in a modern classroom'
    }).meta({
        description: "Large feature image",
    }),
    bullets: z.array(z.string().min(10).max(120)).min(4).max(6).default([
        'Hands-on experience with cutting-edge AI tools and platforms',
        'Mentorship from industry experts and academics',
        'Development of critical thinking and problem-solving skills',
        'Preparation for future careers in technology',
        'Collaborative projects that encourage teamwork',
        'Certification upon completion of program requirements'
    ]).meta({
        description: "List of key bullet points",
    }),
});
type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <IntelFonts />
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden"
            >
                {/* Red Border Frame - 48px only on right and bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
                <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>
                
                <div className="h-full flex gap-8 p-12 pr-20 pb-20">
                    <div className="w-2/5 flex items-center justify-center">
                        <div className="relative w-full h-[400px] rounded-xl overflow-hidden shadow-lg">
                            <img src={data?.image?.__image_url__ || ''} alt={data?.image?.__image_prompt__ || ''} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-red-900/20"></div>
                        </div>
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] mb-6">{data?.title || 'AI Learning Benefits'}</h1>
                        <div className="w-20 h-1 bg-[#FF5662] mb-8"></div>
                        <ul className="space-y-4">
                            {data?.bullets && data.bullets.map((bullet, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-6 h-6 bg-[#C81326] rounded-full flex items-center justify-center mt-1">
                                        <span className="text-white text-xs font-bold">✓</span>
                                    </div>
                                    <span className="font-intel-regular text-base text-gray-700 leading-relaxed">{bullet}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                
                {/* Logo - Inside bottom red strip, before the pink square */}
                <div 
                    className="absolute bottom-0 right-12 h-12 flex items-center justify-center pr-2"
                    style={{ zIndex: 10 }}
                >
                    <img 
                        src={typeof intelLogo === 'string' ? intelLogo : intelLogo.src} 
                        alt="Intel Logo" 
                        className="h-10 w-auto object-contain"
                    />
                </div>

                {/* Pink Square - Bottom Right Corner (48px x 48px) */}
                <div 
                    className="absolute bottom-0 right-0 w-12 h-12"
                    style={{ background: '#FF5662', zIndex: 5 }}
                />
            </div>
        </>
    );
};

export default SlideComponent;
