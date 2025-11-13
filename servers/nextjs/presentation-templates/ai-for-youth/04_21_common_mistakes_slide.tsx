import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-common-mistakes-slide';
export const layoutName = 'AI For Youth Common Mistakes';
export const layoutDescription = 'A slide with transition theme background, section heading, and list of common mistakes/pitfalls with solutions. This is an educational content slide for teaching what to avoid and best practices. Use for: Common errors, pitfalls to avoid, troubleshooting, debugging tips, best practices, what not to do.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Common Pitfalls in Deep Learning').meta({
        description: "Main title of the slide",
    }),
    mistakes: z.array(z.object({
        mistake: z.string().min(10).max(100).meta({
            description: "Description of the common mistake",
        }),
        solution: z.string().min(10).max(150).meta({
            description: "How to avoid or fix the mistake",
        }),
    })).min(3).max(5).default([
        {
            mistake: 'Using too high learning rate',
            solution: 'Start with smaller learning rates (0.001-0.01) and use learning rate schedules or adaptive optimizers like Adam'
        },
        {
            mistake: 'Not normalizing input data',
            solution: 'Always normalize/standardize inputs to have zero mean and unit variance for faster convergence'
        },
        {
            mistake: 'Training on too few epochs',
            solution: 'Monitor validation loss and use early stopping to ensure adequate training without overfitting'
        },
        {
            mistake: 'Forgetting to shuffle training data',
            solution: 'Shuffle data before each epoch to prevent the model from learning spurious patterns from data order'
        }
    ]).meta({
        description: "List of common mistakes and their solutions",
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
                    <div className="mb-10">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'Common Pitfalls in Deep Learning'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-4"></div>
                    </div>

                    {/* Mistakes List */}
                    <div className="flex-1 space-y-6">
                        {data?.mistakes && data.mistakes.length > 0 ? (
                            data.mistakes.map((item, index) => (
                                <div key={index} className="border-l-4 border-[#C81326] bg-gradient-to-r from-red-50 to-transparent rounded-r-lg p-4 shadow-sm">
                                    <div className="flex items-start gap-4">
                                        {/* Warning Icon */}
                                        <div className="flex-shrink-0 w-10 h-10 bg-[#C81326] rounded-full flex items-center justify-center shadow-md">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                            </svg>
                                        </div>
                                        
                                        {/* Content */}
                                        <div className="flex-1">
                                            <h3 className="font-intel-light text-lg font-semibold text-[#C81326] mb-2">
                                                ❌ {item.mistake}
                                            </h3>
                                            <div className="flex items-start gap-2">
                                                <span className="text-green-600 font-bold text-base flex-shrink-0">✓</span>
                                                <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                                                    {item.solution}
                                                </p>
                                            </div>
                                        </div>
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
