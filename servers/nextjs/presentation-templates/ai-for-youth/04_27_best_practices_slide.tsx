import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-best-practices-slide';
export const layoutName = 'AI For Youth Best Practices';
export const layoutDescription = 'A slide with transition theme background, section heading, and list of best practices with icons. This is an educational content slide for teaching recommended approaches. Use for: Best practices, tips, recommendations, guidelines, dos and donts, professional advice, optimization tips.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Deep Learning Best Practices').meta({
        description: "Main title of the slide",
    }),
    subtitle: z.string().min(10).max(150).default('Follow these guidelines for better model performance').meta({
        description: "Subtitle providing context",
    }),
    practices: z.array(z.object({
        title: z.string().min(5).max(60).meta({
            description: "Best practice title",
        }),
        description: z.string().min(10).max(150).meta({
            description: "Detailed explanation",
        }),
    })).min(4).max(6).default([
        {
            title: 'Always Use Data Augmentation',
            description: 'Increase dataset diversity with rotation, flipping, and scaling to improve generalization'
        },
        {
            title: 'Monitor Both Training and Validation Loss',
            description: 'Track both metrics to detect overfitting early and stop training at the right time'
        },
        {
            title: 'Start with Pretrained Models',
            description: 'Leverage transfer learning with models trained on ImageNet for faster convergence'
        },
        {
            title: 'Use Appropriate Batch Sizes',
            description: 'Balance between training speed and memory - typically 32, 64, or 128 samples per batch'
        },
        {
            title: 'Implement Learning Rate Scheduling',
            description: 'Reduce learning rate when validation loss plateaus for fine-tuned optimization'
        },
        {
            title: 'Save Model Checkpoints',
            description: 'Save best models during training to recover from crashes and experiment with different strategies'
        }
    ]).meta({
        description: "List of best practices",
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
                <div className="h-full flex flex-col p-12 lg:p-14 pr-20 pb-20">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'Deep Learning Best Practices'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-3"></div>
                        <p className="font-intel-regular text-base text-gray-600 mt-4">
                            {data?.subtitle || 'Follow these guidelines for better model performance'}
                        </p>
                    </div>

                    {/* Best Practices Grid */}
                    <div className="flex-1 grid grid-cols-2 gap-5">
                        {data?.practices && data.practices.length > 0 ? (
                            data.practices.map((practice, index) => (
                                <div 
                                    key={index}
                                    className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-4 border-2 border-red-200 shadow-md flex flex-col"
                                >
                                    {/* Icon and Title */}
                                    <div className="flex items-start gap-3 mb-3">
                                        <div className="flex-shrink-0 w-10 h-10 bg-[#C81326] rounded-full flex items-center justify-center shadow-md">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <h3 className="font-intel-light text-lg font-semibold text-[#C81326] leading-tight flex-1">
                                            {practice.title}
                                        </h3>
                                    </div>
                                    
                                    {/* Description */}
                                    <p className="font-intel-regular text-base text-gray-700 leading-snug">
                                        {practice.description}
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
