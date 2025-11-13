import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-timeline-roadmap-slide';
export const layoutName = 'AI For Youth Timeline Roadmap';
export const layoutDescription = 'A slide with transition theme background, section heading, subsection heading, and horizontal timeline with milestones, dates, and descriptions. This is a section content slide for chronological information. Use for: Timelines, roadmaps, project schedules, historical events, milestones, chronological progressions.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Program Timeline').meta({
        description: "Main title of the slide",
    }),
    subtitle: z.string().min(5).max(100).default('Our journey towards empowering the next generation with AI').meta({
        description: "Subtitle or description",
    }),
    milestones: z.array(z.object({
        period: z.string().min(2).max(30).meta({
            description: "Time period or phase (e.g., 'Q1 2025', 'Phase 1')",
        }),
        title: z.string().min(3).max(50).meta({
            description: "Milestone title",
        }),
        description: z.string().min(10).max(120).meta({
            description: "Brief description of the milestone",
        }),
    })).min(3).max(4).default([
        {
            period: 'Phase 1',
            title: 'Program Launch',
            description: 'Introduction of AI For Youth initiative to schools and educators'
        },
        {
            period: 'Phase 2',
            title: 'Training Sessions',
            description: 'Workshops and training for students and teachers'
        },
        {
            period: 'Phase 3',
            title: 'Project Development',
            description: 'Students work on real-world AI applications and solutions'
        },
        {
            period: 'Phase 4',
            title: 'Showcase Events',
            description: 'Regional competitions and demonstrations of student projects'
        }
    ]).meta({
        description: "List of timeline milestones",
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

                {/* Content */}
                <div className="h-full flex flex-col p-12 lg:p-16">
                    {/* Header */}
                    <div className="mb-10">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'Program Timeline'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-4 mb-3"></div>
                        <p className="font-intel-regular text-base text-gray-600">
                            {data?.subtitle || 'Our journey towards empowering the next generation with AI'}
                        </p>
                    </div>

                    {/* Timeline */}
                    <div className="flex-1 relative">
                        {/* Timeline Line */}
                        <div className="absolute top-12 left-8 right-8 h-1 bg-gradient-to-r from-red-600 via-pink-500 to-red-600"></div>

                        {/* Milestones */}
                        <div className="relative grid grid-cols-4 gap-4 h-full">
                            {data?.milestones && data.milestones.length > 0 ? (
                                data.milestones.map((milestone, index) => (
                                    <div key={index} className="flex flex-col items-center">
                                        {/* Timeline Dot */}
                                        <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-pink-500 rounded-full border-4 border-white shadow-lg z-10 mb-4"></div>
                                        
                                        {/* Period Badge */}
                                        <div className="bg-gradient-to-r from-red-600 to-pink-500 text-white px-4 py-2 rounded-lg text-sm font-bold mb-3 shadow-md">
                                            {milestone.period}
                                        </div>

                                        {/* Content Card */}
                                        <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-4 border-2 border-red-100 text-center h-full flex flex-col">
                                            <h3 className="font-intel-light text-lg font-semibold text-[#C81326] mb-2">
                                                {milestone.title}
                                            </h3>
                                            <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                                                {milestone.description}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : null}
                        </div>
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
