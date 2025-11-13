import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-metrics-slide';
export const layoutName = 'AI For Youth Metrics & Stats';
export const layoutDescription = 'A slide with transition theme background, section heading, subsection heading, and grid of metric cards displaying large numbers with labels and descriptions. This is a section content slide for quantitative data. Use for: Statistics, metrics, KPIs, numbers, data highlights, quantitative results, performance indicators.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Deep Learning Performance').meta({
        description: "Main title of the slide",
    }),
    subtitle: z.string().min(5).max(100).default('Key metrics demonstrating model effectiveness').meta({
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
            value: '98.5%',
            label: 'Image Classification Accuracy'
        },
        {
            value: '2.1%',
            label: 'Error Rate on ImageNet'
        },
        {
            value: '152M',
            label: 'Parameters in ResNet-50'
        },
        {
            value: '10x',
            label: 'Faster Training with GPUs'
        }
    ]).meta({
        description: "List of metrics to display",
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

                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#C81326] rounded-full -mr-48 -mt-48"></div>
                    <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FF5662] rounded-full -ml-40 -mb-40"></div>
                </div>
                <div className="relative z-10 h-full flex flex-col p-12 lg:p-16">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'Deep Learning Performance'}
                        </h1>
                        <p className="font-intel-regular text-base text-gray-600 mt-4">
                            {data?.subtitle || 'Key metrics demonstrating model effectiveness'}
                        </p>
                    </div>

                    {/* Metrics Grid */}
                    <div className="flex-1 grid grid-cols-2 gap-8">
                        {data?.metrics && data.metrics.length > 0 ? (
                            data.metrics.map((metric, index) => (
                                <div 
                                    key={index} 
                                    className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-8 shadow-md border-2 border-red-100 flex flex-col justify-center items-center text-center"
                                >
                                    <div className="font-intel-light text-5xl font-bold text-[#C81326] mb-4">
                                        {metric.value}
                                    </div>
                                    <div className="font-intel-light text-lg font-semibold text-gray-700">
                                        {metric.label}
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
