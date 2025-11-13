import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-quiz-slide';
export const layoutName = 'AI For Youth Quiz Question';
export const layoutDescription = 'A slide with transition theme background, question prompt, and multiple choice options. This is an educational content slide for assessment and engagement. Use for: Quiz questions, assessments, knowledge checks, multiple choice questions, interactive learning, student evaluation.';

export const Schema = z.object({
    question: z.string().min(10).max(200).default('What is the primary purpose of the activation function in a neural network?').meta({
        description: "Quiz question",
    }),
    options: z.array(z.string().min(5).max(150)).min(3).max(5).default([
        'To introduce non-linearity and enable learning of complex patterns',
        'To reduce the number of parameters in the network',
        'To prevent overfitting by adding regularization',
        'To increase the training speed of the model'
    ]).meta({
        description: "Multiple choice options (first option is typically correct)",
    }),
    hint: z.string().min(10).max(200).optional().default('Think about what makes neural networks powerful compared to linear models').meta({
        description: "Optional hint to guide students",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    const optionLabels = ['A', 'B', 'C', 'D', 'E'];
    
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
                    <div className="mb-8">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="bg-[#C81326] text-white px-4 py-2 rounded-lg font-intel-light text-lg font-semibold">
                                Question
                            </div>
                        </div>
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            Quick Check
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-4"></div>
                    </div>

                    {/* Question */}
                    <div className="mb-8">
                        <p className="font-intel-regular text-base text-gray-800 leading-relaxed text-lg">
                            {data?.question || 'What is the primary purpose of the activation function in a neural network?'}
                        </p>
                    </div>

                    {/* Options */}
                    <div className="flex-1 space-y-4">
                        {data?.options && data.options.length > 0 ? (
                            data.options.map((option, index) => (
                                <div 
                                    key={index} 
                                    className="flex items-center gap-4 bg-gradient-to-r from-red-50 to-transparent border-2 border-red-100 rounded-lg p-4 hover:border-[#C81326] transition-all cursor-pointer"
                                >
                                    <div className="flex-shrink-0 w-10 h-10 bg-white border-2 border-[#C81326] rounded-full flex items-center justify-center font-intel-light text-lg font-bold text-[#C81326]">
                                        {optionLabels[index]}
                                    </div>
                                    <p className="font-intel-regular text-base text-gray-800 leading-relaxed">
                                        {option}
                                    </p>
                                </div>
                            ))
                        ) : null}
                    </div>

                    {/* Optional Hint */}
                    {data?.hint && (
                        <div className="mt-6 flex items-start gap-3 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                            <svg className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                            <div>
                                <p className="font-intel-light text-lg font-semibold text-yellow-800 mb-1">Hint:</p>
                                <p className="font-intel-regular text-base text-yellow-700">
                                    {data.hint}
                                </p>
                            </div>
                        </div>
                    )}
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
