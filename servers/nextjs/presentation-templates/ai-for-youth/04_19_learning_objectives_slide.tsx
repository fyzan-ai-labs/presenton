import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-learning-objectives-slide';
export const layoutName = 'AI For Youth Learning Objectives';
export const layoutDescription = 'A slide with transition theme background, lesson title, and clear learning objectives with checkmarks. This is an educational content slide for setting expectations and outcomes. Use for: Learning objectives, lesson goals, outcomes, what students will learn, session objectives, educational goals.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Learning Objectives').meta({
        description: "Main title of the slide",
    }),
    subtitle: z.string().min(10).max(150).default('By the end of this lesson, you will be able to:').meta({
        description: "Subtitle or introductory text",
    }),
    objectives: z.array(z.object({
        objective: z.string().min(10).max(150).meta({
            description: "Learning objective statement",
        }),
    })).min(3).max(6).default([
        { objective: 'Explain the fundamental architecture of deep neural networks' },
        { objective: 'Implement a convolutional neural network using TensorFlow' },
        { objective: 'Understand how backpropagation trains neural networks' },
        { objective: 'Evaluate model performance using appropriate metrics' },
        { objective: 'Apply transfer learning to solve real-world problems' }
    ]).meta({
        description: "List of learning objectives",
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
                <div className="h-full flex flex-col justify-center p-12 lg:p-20 pr-24 pb-24">
                    {/* Header */}
                    <div className="mb-10">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'Learning Objectives'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-4"></div>
                        <p className="font-intel-regular text-base text-gray-600 mt-6">
                            {data?.subtitle || 'By the end of this lesson, you will be able to:'}
                        </p>
                    </div>

                    {/* Objectives List */}
                    <div className="space-y-5">
                        {data?.objectives && data.objectives.length > 0 ? (
                            data.objectives.map((item, index) => (
                                <div key={index} className="flex items-start gap-4 bg-gradient-to-r from-red-50 to-transparent p-4 rounded-lg">
                                    {/* Checkmark Icon */}
                                    <div className="flex-shrink-0 w-8 h-8 bg-[#C81326] rounded-full flex items-center justify-center shadow-md">
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    
                                    {/* Objective Text */}
                                    <p className="font-intel-regular text-base text-gray-800 leading-relaxed flex-1 pt-1">
                                        {item.objective}
                                    </p>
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
