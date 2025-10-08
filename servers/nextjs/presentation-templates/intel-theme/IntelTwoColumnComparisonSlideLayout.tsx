import React from 'react';
import * as z from "zod";

export const layoutId = 'intel-two-column-comparison-slide';
export const layoutName = 'Intel Two Column Comparison';
export const layoutDescription = 'Compare two concepts, products, or approaches side by side';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Performance Comparison').meta({
        description: "Main title of the slide",
    }),
    leftColumn: z.object({
        heading: z.string().min(3).max(40).meta({
            description: "Heading for left column",
        }),
        points: z.array(z.string().min(5).max(100)).min(3).max(5).meta({
            description: "Key points for left column",
        }),
    }).default({
        heading: 'Traditional Architecture',
        points: [
            'Limited parallel processing capabilities',
            'Higher power consumption per operation',
            'Slower data transfer rates',
            'Less efficient thermal management'
        ]
    }).meta({
        description: "Content for left column",
    }),
    rightColumn: z.object({
        heading: z.string().min(3).max(40).meta({
            description: "Heading for right column",
        }),
        points: z.array(z.string().min(5).max(100)).min(3).max(5).meta({
            description: "Key points for right column",
        }),
    }).default({
        heading: 'Intel Advanced Architecture',
        points: [
            'Massively parallel processing with AI acceleration',
            '30% reduction in power consumption',
            'Ultra-fast memory bandwidth up to 200GB/s',
            'Intelligent thermal design for sustained performance'
        ]
    }).meta({
        description: "Content for right column",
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
                    <div className="mb-8">
                        <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                            {data?.title || 'Performance Comparison'}
                        </h1>
                        <div className="w-24 h-1 bg-blue-600 mt-4"></div>
                    </div>

                    {/* Two Column Comparison */}
                    <div className="flex-1 flex gap-8">
                        {/* Left Column */}
                        <div className="flex-1 bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
                            <h2 className="text-2xl font-bold text-gray-700 mb-6 pb-3 border-b-2 border-gray-300">
                                {data?.leftColumn?.heading || 'Traditional Architecture'}
                            </h2>
                            <ul className="space-y-4">
                                {data?.leftColumn?.points && data.leftColumn.points.length > 0 ? (
                                    data.leftColumn.points.map((point, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <div className="flex-shrink-0 w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center mt-1">
                                                <span className="text-white text-xs font-bold">✓</span>
                                            </div>
                                            <span className="text-base text-gray-700 leading-relaxed">
                                                {point}
                                            </span>
                                        </li>
                                    ))
                                ) : null}
                            </ul>
                        </div>

                        {/* Right Column - Highlighted */}
                        <div className="flex-1 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200 shadow-lg">
                            <h2 className="text-2xl font-bold text-blue-600 mb-6 pb-3 border-b-2 border-blue-300">
                                {data?.rightColumn?.heading || 'Intel Advanced Architecture'}
                            </h2>
                            <ul className="space-y-4">
                                {data?.rightColumn?.points && data.rightColumn.points.length > 0 ? (
                                    data.rightColumn.points.map((point, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full flex items-center justify-center mt-1">
                                                <span className="text-white text-xs font-bold">✓</span>
                                            </div>
                                            <span className="text-base text-gray-800 leading-relaxed font-medium">
                                                {point}
                                            </span>
                                        </li>
                                    ))
                                ) : null}
                            </ul>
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
