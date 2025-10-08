import React from 'react';
import * as z from "zod";

export const layoutId = 'intel-key-points-slide';
export const layoutName = 'Intel Key Points';
export const layoutDescription = 'Display key points or benefits in a clean bulleted format with Intel branding';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Key Innovations').meta({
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
            heading: 'Advanced AI Integration',
            description: 'Built-in AI acceleration for machine learning workloads and intelligent data processing'
        },
        {
            heading: 'Enhanced Security',
            description: 'Hardware-level security features protecting data and applications from emerging threats'
        },
        {
            heading: 'Energy Efficiency',
            description: 'Optimized power management delivering maximum performance per watt'
        },
        {
            heading: 'Scalable Architecture',
            description: 'Flexible design that scales from edge devices to massive data centers'
        }
    ]).meta({
        description: "List of key points or benefits",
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
                        <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                            {data?.title || 'Key Innovations'}
                        </h1>
                        <div className="w-24 h-1 bg-blue-600 mt-4"></div>
                    </div>

                    {/* Key Points Grid */}
                    <div className="flex-1 grid grid-cols-2 gap-6">
                        {data?.points && data.points.length > 0 ? (
                            data.points.map((point, index) => (
                                <div key={index} className="flex gap-4 items-start">
                                    {/* Number Badge */}
                                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center shadow-md">
                                        <span className="text-white font-bold text-xl">
                                            {index + 1}
                                        </span>
                                    </div>
                                    
                                    {/* Content */}
                                    <div className="flex-1">
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                            {point.heading}
                                        </h3>
                                        <p className="text-base text-gray-600 leading-relaxed">
                                            {point.description}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : null}
                    </div>

                    {/* Footer Branding */}
                    <div className="mt-8">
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
