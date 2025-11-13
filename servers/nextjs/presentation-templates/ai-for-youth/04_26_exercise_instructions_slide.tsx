import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-exercise-instructions-slide';
export const layoutName = 'AI For Youth Exercise Instructions';
export const layoutDescription = 'A slide with transition theme background, exercise title, objectives, and step-by-step instructions. This is an educational content slide for guiding hands-on activities. Use for: Lab instructions, exercise steps, practical activities, hands-on tasks, coding exercises, workshop activities.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Hands-On Exercise').meta({
        description: "Exercise title",
    }),
    objective: z.string().min(10).max(200).default('Build and train a simple CNN to classify handwritten digits from the MNIST dataset').meta({
        description: "What students will accomplish",
    }),
    duration: z.string().min(3).max(30).default('30 minutes').meta({
        description: "Expected time to complete",
    }),
    steps: z.array(z.object({
        step: z.string().min(10).max(150).meta({
            description: "Instruction step",
        }),
    })).min(4).max(8).default([
        { step: 'Import TensorFlow and load the MNIST dataset' },
        { step: 'Normalize pixel values to range [0, 1]' },
        { step: 'Build a CNN with Conv2D, MaxPooling, and Dense layers' },
        { step: 'Compile the model with Adam optimizer and sparse categorical crossentropy loss' },
        { step: 'Train the model for 5 epochs with validation split' },
        { step: 'Evaluate model accuracy on test dataset' },
        { step: 'Visualize predictions on sample images' }
    ]).meta({
        description: "Step-by-step instructions",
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
                <div className="h-full flex flex-col p-12 lg:p-16 pr-20 pb-20">
                    {/* Header */}
                    <div className="mb-6">
                        <div className="flex items-center gap-4 mb-3">
                            <div className="bg-[#C81326] text-white px-4 py-2 rounded-lg font-intel-light text-lg font-semibold flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                </svg>
                                Exercise
                            </div>
                            <div className="bg-pink-100 text-[#C81326] px-3 py-1 rounded-lg font-intel-regular text-base font-semibold">
                                ⏱ {data?.duration || '30 minutes'}
                            </div>
                        </div>
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'Hands-On Exercise'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-3"></div>
                    </div>

                    {/* Objective */}
                    <div className="mb-6">
                        <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-lg p-4 border-l-4 border-[#C81326]">
                            <h2 className="font-intel-light text-lg font-semibold text-[#C81326] mb-2">
                                Objective
                            </h2>
                            <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                                {data?.objective || 'Build and train a simple CNN to classify handwritten digits from the MNIST dataset'}
                            </p>
                        </div>
                    </div>

                    {/* Instructions */}
                    <div className="flex-1 overflow-y-auto">
                        <h2 className="font-intel-light text-lg font-semibold text-[#C81326] mb-4">
                            Instructions
                        </h2>
                        <div className="space-y-3">
                            {data?.steps && data.steps.length > 0 ? (
                                data.steps.map((item, index) => (
                                    <div key={index} className="flex items-start gap-4">
                                        {/* Step Number */}
                                        <div className="flex-shrink-0 w-9 h-9 bg-[#C81326] rounded-lg flex items-center justify-center shadow-md">
                                            <span className="text-white font-bold text-base">
                                                {index + 1}
                                            </span>
                                        </div>
                                        
                                        {/* Step Content */}
                                        <div className="flex-1 pt-1">
                                            <p className="font-intel-regular text-base text-gray-800 leading-relaxed">
                                                {item.step}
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
