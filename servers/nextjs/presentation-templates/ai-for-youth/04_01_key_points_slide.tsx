import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';

export const layoutId = 'ai-for-youth-key-points-slide';
export const layoutName = 'AI For Youth Key Points';
export const layoutDescription = 'A slide with transition theme background, section heading at top, subsection heading, and bullet points with icons for key points. This is a section content slide for presenting main ideas in bulleted format. Use for: Key points, benefits, main ideas, summarizing concepts, listing important information.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Program Benefits').meta({
        description: "Main title of the slide",
    }),
    points: z.array(z.object({
        heading: z.string().min(3).max(60).meta({
            description: "Brief heading for the point",
        }),
        description: z.string().min(10).max(150).meta({
            description: "Description of the point",
        }),
    })).min(3).max(4).default([
        {
            heading: 'Hands-on AI Experience',
            description: 'Students gain practical experience with AI tools and technologies through interactive workshops'
        },
        {
            heading: 'Mentorship Opportunities',
            description: 'Connect with industry professionals and academics who guide students in their AI journey'
        },
        {
            heading: 'Career Preparation',
            description: 'Develop skills that prepare students for future careers in AI and technology fields'
        },
        {
            heading: 'Community Building',
            description: 'Join a network of like-minded peers passionate about AI and its positive impact on society'
        }
    ]).meta({
        description: "List of key points or benefits",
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

                {/* Content */}
                <div className="h-full flex flex-col p-12 lg:p-16">
                    {/* Header */}
                    <div className="mb-10">
                        <h1 className="text-5xl lg:text-6xl font-bold text-[#C81326] leading-tight font-intel-text">
                            {data?.title || 'Program Benefits'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-4"></div>
                    </div>

                    {/* Key Points Grid */}
                    <div className="flex-1 grid grid-cols-2 gap-6">
                        {data?.points && data.points.length > 0 ? (
                            data.points.map((point, index) => (
                                <div key={index} className="flex gap-4 items-start">
                                    {/* Number Badge */}
                                    <div className="flex-shrink-0 w-12 h-12 bg-[#C81326] rounded-lg flex items-center justify-center shadow-md">
                                        <span className="text-white font-bold text-xl">
                                            {index + 1}
                                        </span>
                                    </div>
                                    
                                    {/* Content */}
                                    <div className="flex-1">
                                        <h3 className="text-xl font-semibold text-[#C81326] mb-2 font-intel-text">
                                            {point.heading}
                                        </h3>
                                        <p className="text-base text-gray-700 leading-relaxed font-intel-text">
                                            {point.description}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : null}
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
