import React from 'react';
import * as z from "zod";
import { IconSchema } from '@/presentation-templates/defaultSchemes';

export const layoutId = 'intel-process-steps-slide';
export const layoutName = 'Intel Process Steps';
export const layoutDescription = 'Display a process or workflow with sequential steps and icons';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Development Process').meta({
        description: "Main title of the slide",
    }),
    steps: z.array(z.object({
        icon: IconSchema.meta({
            description: "Icon for the step",
        }),
        title: z.string().min(3).max(40).meta({
            description: "Step title",
        }),
        description: z.string().min(10).max(100).meta({
            description: "Step description",
        }),
    })).min(4).max(5).default([
        {
            icon: {
                __icon_url__: '/static/icons/placeholder.png',
                __icon_query__: 'research design'
            },
            title: 'Research & Design',
            description: 'Analyze requirements and design innovative solutions'
        },
        {
            icon: {
                __icon_url__: '/static/icons/placeholder.png',
                __icon_query__: 'development code'
            },
            title: 'Development',
            description: 'Build and implement cutting-edge technology'
        },
        {
            icon: {
                __icon_url__: '/static/icons/placeholder.png',
                __icon_query__: 'testing quality'
            },
            title: 'Testing & QA',
            description: 'Rigorous testing to ensure reliability and performance'
        },
        {
            icon: {
                __icon_url__: '/static/icons/placeholder.png',
                __icon_query__: 'deployment launch'
            },
            title: 'Deployment',
            description: 'Launch and integrate into production environments'
        },
        {
            icon: {
                __icon_url__: '/static/icons/placeholder.png',
                __icon_query__: 'optimization improvement'
            },
            title: 'Optimization',
            description: 'Continuous improvement and performance enhancement'
        }
    ]).meta({
        description: "List of process steps",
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

                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-1/2 left-0 right-0 h-2 bg-blue-600 transform -translate-y-1/2"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col p-12 lg:p-16">
                    {/* Header */}
                    <div className="mb-10">
                        <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                            {data?.title || 'Development Process'}
                        </h1>
                        <div className="w-24 h-1 bg-blue-600 mt-4"></div>
                    </div>

                    {/* Process Steps */}
                    <div className="flex-1 flex items-center justify-between gap-4">
                        {data?.steps && data.steps.length > 0 ? (
                            data.steps.map((step, index) => (
                                <React.Fragment key={index}>
                                    {/* Step Card */}
                                    <div className="flex-1 flex flex-col items-center text-center">
                                        {/* Icon Circle */}
                                        <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center shadow-lg mb-4">
                                            <img
                                                src={step.icon?.__icon_url__ || ''}
                                                alt={step.icon?.__icon_query__ || ''}
                                                className="w-10 h-10 object-contain brightness-0 invert"
                                            />
                                        </div>

                                        {/* Step Number */}
                                        <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm mb-3">
                                            {index + 1}
                                        </div>

                                        {/* Content */}
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                                            {step.title}
                                        </h3>
                                        <p className="text-sm text-gray-600 leading-relaxed">
                                            {step.description}
                                        </p>
                                    </div>

                                    {/* Arrow Between Steps */}
                                    {index < (data.steps?.length || 0) - 1 && (
                                        <div className="flex items-center">
                                            <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>
                                    )}
                                </React.Fragment>
                            ))
                        ) : null}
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
