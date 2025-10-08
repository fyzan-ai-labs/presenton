import React from 'react';
import * as z from "zod";

export const layoutId = 'intel-timeline-roadmap-slide';
export const layoutName = 'Intel Timeline Roadmap';
export const layoutDescription = 'Display timeline or roadmap with milestones in a horizontal flow';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Technology Roadmap').meta({
        description: "Main title of the slide",
    }),
    subtitle: z.string().min(5).max(100).default('Our journey towards next-generation computing').meta({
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
            period: 'Q1 2025',
            title: 'Architecture Launch',
            description: 'Release of new processor architecture with enhanced AI capabilities'
        },
        {
            period: 'Q2 2025',
            title: 'Platform Integration',
            description: 'Integration with major cloud platforms and enterprise systems'
        },
        {
            period: 'Q3 2025',
            title: 'Performance Optimization',
            description: 'Advanced performance tuning and efficiency improvements'
        },
        {
            period: 'Q4 2025',
            title: 'Global Deployment',
            description: 'Worldwide availability and full-scale production deployment'
        }
    ]).meta({
        description: "List of timeline milestones",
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
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden"
                style={{
                    fontFamily: 'Inter, sans-serif'
                }}
            >
                {/* Intel Blue Header Bar */}
                <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-blue-600 to-cyan-500"></div>

                {/* Content */}
                <div className="h-full flex flex-col p-12 lg:p-16">
                    {/* Header */}
                    <div className="mb-10">
                        <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                            {data?.title || 'Technology Roadmap'}
                        </h1>
                        <div className="w-24 h-1 bg-blue-600 mt-4 mb-3"></div>
                        <p className="text-lg text-gray-600">
                            {data?.subtitle || 'Our journey towards next-generation computing'}
                        </p>
                    </div>

                    {/* Timeline */}
                    <div className="flex-1 relative">
                        {/* Timeline Line */}
                        <div className="absolute top-12 left-8 right-8 h-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600"></div>

                        {/* Milestones */}
                        <div className="relative grid grid-cols-4 gap-4 h-full">
                            {data?.milestones && data.milestones.length > 0 ? (
                                data.milestones.map((milestone, index) => (
                                    <div key={index} className="flex flex-col items-center">
                                        {/* Timeline Dot */}
                                        <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full border-4 border-white shadow-lg z-10 mb-4"></div>
                                        
                                        {/* Period Badge */}
                                        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-bold mb-3 shadow-md">
                                            {milestone.period}
                                        </div>

                                        {/* Content Card */}
                                        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-100 text-center h-full flex flex-col">
                                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                                {milestone.title}
                                            </h3>
                                            <p className="text-sm text-gray-700 leading-relaxed">
                                                {milestone.description}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : null}
                        </div>
                    </div>

                    {/* Footer Branding */}
                    <div className="mt-6">
                        <span className="text-blue-600 font-bold text-base tracking-wider">
                            INTEL
                        </span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
