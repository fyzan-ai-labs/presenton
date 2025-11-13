import React from 'react';
import * as z from "zod";
import { ImageSchema } from '@/presentation-templates/defaultSchemes';
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-concept-explanation-slide';
export const layoutName = 'AI For Youth Concept Explanation';
export const layoutDescription = 'A slide with transition theme background, concept title, detailed explanation text, and large diagram/illustration area. This is an educational content slide for teaching complex concepts with visual aids. Use for: Explaining new concepts, technical topics, architecture diagrams, illustrating ideas with visuals, concept introductions.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Understanding Backpropagation').meta({
        description: "Main title of the concept",
    }),
    explanation: z.string().min(20).max(400).default('Backpropagation is the algorithm used to train neural networks. It works by calculating the gradient of the loss function with respect to each weight by applying the chain rule, propagating error derivatives backward from the output layer to the input layer. This allows the network to adjust weights to minimize prediction errors.').meta({
        description: "Detailed explanation of the concept",
    }),
    diagram: ImageSchema.meta({
        description: "Diagram or illustration to visualize the concept",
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
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'Understanding Backpropagation'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-4"></div>
                    </div>

                    {/* Two Column Layout */}
                    <div className="flex-1 flex gap-8">
                        {/* Left: Explanation Text */}
                        <div className="flex-1 flex flex-col justify-center">
                            <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                                {data?.explanation || 'Backpropagation is the algorithm used to train neural networks. It works by calculating the gradient of the loss function with respect to each weight by applying the chain rule, propagating error derivatives backward from the output layer to the input layer. This allows the network to adjust weights to minimize prediction errors.'}
                            </p>
                        </div>

                        {/* Right: Diagram Area */}
                        <div className="flex-1 flex items-center justify-center">
                            {data?.diagram?.__image_url__ ? (
                                <img
                                    src={data.diagram.__image_url__}
                                    alt={data.diagram?.__image_query__ || 'Concept Diagram'}
                                    className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
                                />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-red-50 to-pink-50 rounded-lg border-2 border-red-200 flex items-center justify-center">
                                    <div className="text-center p-6">
                                        <svg className="w-24 h-24 mx-auto text-[#C81326] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                        <p className="font-intel-regular text-base text-gray-500">Add diagram here</p>
                                    </div>
                                </div>
                            )}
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
