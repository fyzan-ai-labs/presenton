import React from 'react';
import * as z from "zod";

export const layoutId = 'intel-metrics-slide';
export const layoutName = 'Intel Metrics & Stats';
export const layoutDescription = 'Showcase important metrics and statistics with Intel branding';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Performance Metrics').meta({
        description: "Main title of the slide",
    }),
    subtitle: z.string().min(5).max(100).default('Real-world performance improvements across key benchmarks').meta({
        description: "Subtitle or context for the metrics",
    }),
    metrics: z.array(z.object({
        value: z.string().min(1).max(20).meta({
            description: "Metric value (e.g., '45%', '10x', '2.5M')",
        }),
        label: z.string().min(3).max(60).meta({
            description: "Label describing the metric",
        }),
    })).min(3).max(4).default([
        {
            value: '45%',
            label: 'Faster Processing Speed'
        },
        {
            value: '30%',
            label: 'Lower Power Consumption'
        },
        {
            value: '10x',
            label: 'AI Performance Boost'
        },
        {
            value: '99.9%',
            label: 'System Reliability'
        }
    ]).meta({
        description: "List of metrics to display",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap"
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

                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full -mr-48 -mt-48"></div>
                    <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500 rounded-full -ml-40 -mb-40"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col p-12 lg:p-16">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                            {data?.title || 'Performance Metrics'}
                        </h1>
                        <div className="w-24 h-1 bg-blue-600 mt-4"></div>
                        <p className="text-xl text-gray-600 mt-4">
                            {data?.subtitle || 'Real-world performance improvements across key benchmarks'}
                        </p>
                    </div>

                    {/* Metrics Grid */}
                    <div className="flex-1 grid grid-cols-2 gap-8">
                        {data?.metrics && data.metrics.length > 0 ? (
                            data.metrics.map((metric, index) => (
                                <div 
                                    key={index} 
                                    className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-md border-2 border-blue-100 flex flex-col justify-center items-center text-center"
                                >
                                    <div className="text-6xl lg:text-7xl font-extrabold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-4">
                                        {metric.value}
                                    </div>
                                    <div className="text-xl font-semibold text-gray-700">
                                        {metric.label}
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
