import React from 'react';
import * as z from "zod";
import { IconSchema } from '@/presentation-templates/defaultSchemes';
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-process-steps-slide';
export const layoutName = 'AI For Youth Process Steps';
export const layoutDescription = 'A slide with transition theme background, section heading, subsection heading, and sequential numbered steps with icons and descriptions in a horizontal or vertical flow. This is a section content slide for step-by-step processes. Use for: Workflows, processes, sequential steps, how-to guides, procedures, instructions.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Deep Learning Workflow').meta({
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
                __icon_query__: 'data collection dataset'
            },
            title: 'Data Collection',
            description: 'Gather and prepare large datasets for training'
        },
        {
            icon: {
                __icon_url__: '/static/icons/placeholder.png',
                __icon_query__: 'neural network architecture'
            },
            title: 'Model Design',
            description: 'Design neural network architecture and layers'
        },
        {
            icon: {
                __icon_url__: '/static/icons/placeholder.png',
                __icon_query__: 'training optimization'
            },
            title: 'Training',
            description: 'Train model using backpropagation and optimization'
        },
        {
            icon: {
                __icon_url__: '/static/icons/placeholder.png',
                __icon_query__: 'validation testing'
            },
            title: 'Validation',
            description: 'Evaluate model performance on test data'
        },
        {
            icon: {
                __icon_url__: '/static/icons/placeholder.png',
                __icon_query__: 'deployment production'
            },
            title: 'Deployment',
            description: 'Deploy model to production for real-world use'
        }
    ]).meta({
        description: "List of process steps",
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
                <div className="relative z-10 h-full flex flex-col p-12 lg:p-16">
                    {/* Header */}
                    <div className="mb-10">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'Deep Learning Workflow'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-4"></div>
                    </div>

                    {/* Process Steps */}
                    <div className="flex-1 flex items-center justify-between gap-4">
                        {data?.steps && data.steps.length > 0 ? (
                            data.steps.map((step, index) => (
                                <React.Fragment key={index}>
                                    {/* Step Card */}
                                    <div className="flex-1 flex flex-col items-center text-center">
                                        {/* Icon Circle */}
                                        <div className="w-20 h-20 bg-[#C81326] rounded-full flex items-center justify-center shadow-lg mb-4">
                                            {step.icon?.__icon_url__ ? (
                                                <img
                                                    src={step.icon.__icon_url__}
                                                    alt={step.icon?.__icon_query__ || ''}
                                                    className="w-10 h-10 object-contain brightness-0 invert"
                                                    onError={(e) => {
                                                        e.currentTarget.style.display = 'none';
                                                    }}
                                                />
                                            ) : (
                                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                                </svg>
                                            )}
                                        </div>

                                        {/* Step Number */}
                                        <div className="w-8 h-8 bg-red-100 text-[#C81326] rounded-full flex items-center justify-center font-bold text-sm mb-3">
                                            {index + 1}
                                        </div>

                                        {/* Content */}
                                        <h3 className="font-intel-light text-lg font-semibold text-[#C81326] mb-2">
                                            {step.title}
                                        </h3>
                                        <p className="font-intel-regular text-base text-gray-600 leading-relaxed">
                                            {step.description}
                                        </p>
                                    </div>

                                    {/* Arrow Between Steps */}
                                    {index < (data.steps?.length || 0) - 1 && (
                                        <div className="flex items-center">
                                            <svg className="w-8 h-8 text-[#FF5662]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>
                                    )}
                                </React.Fragment>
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
