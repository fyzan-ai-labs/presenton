import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';

export const layoutId = 'ai-for-youth-call-to-action-slide';
export const layoutName = 'AI For Youth Call to Action';
export const layoutDescription = 'A slide with transition theme background, section heading, subsection heading, prominent call-to-action message, and action button or next steps. This is a section content slide for driving action. Use for: Call-to-action, next steps, encouraging engagement, prompting action, conversion slides.';

export const Schema = z.object({
    headline: z.string().min(5).max(60).default('Join the AI For Youth Initiative').meta({
        description: "Main headline",
    }),
    subheadline: z.string().min(10).max(150).default('Empower the next generation with artificial intelligence education and tools').meta({
        description: "Supporting subheadline",
    }),
    ctaButtons: z.array(z.object({
        text: z.string().min(3).max(40).meta({
            description: "Button text",
        }),
        description: z.string().min(5).max(80).meta({
            description: "Button description",
        }),
    })).min(2).max(3).default([
        { text: 'Register Students', description: 'Sign up your school for the program' },
        { text: 'Schedule a Workshop', description: 'Arrange for an AI expert visit' },
        { text: 'Contact Program Team', description: 'Get more information about the initiative' }
    ]).meta({
        description: "Call-to-action buttons",
    }),
});
type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden font-intel-text"
            >
                {/* Red Border Frame - 48px only on right and bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
                <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>
                
                <div className="relative z-10 h-full flex flex-col justify-center items-center p-12 lg:p-20 text-center">
                    <h1 className="text-5xl lg:text-6xl font-bold text-[#C81326] mb-6 leading-tight">{data?.headline || 'Join the AI For Youth Initiative'}</h1>
                    <div className="w-32 h-1 bg-[#FF5662] mb-8"></div>
                    <p className="text-2xl text-gray-700 mb-12 max-w-3xl leading-relaxed">{data?.subheadline || 'Empower the next generation with artificial intelligence education and tools'}</p>
                    <div className="flex flex-wrap gap-6 justify-center">
                        {data?.ctaButtons && data.ctaButtons.map((button, index) => (
                            <div key={index} className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-shadow min-w-[280px] border-2 border-red-200">
                                <div className="text-2xl font-bold text-[#C81326] mb-2">{button.text}</div>
                                <div className="text-sm text-gray-600">{button.description}</div>
                            </div>
                        ))}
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
