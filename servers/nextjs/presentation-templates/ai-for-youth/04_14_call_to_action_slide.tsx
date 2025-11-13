import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-key-takeaways-slide';
export const layoutName = 'AI For Youth Key Takeaways & Next Steps';
export const layoutDescription = 'A slide with transition theme background, section heading, key learning points, and actionable next steps. This is a section summary slide for reinforcing learning. Use for: Key takeaways, lesson summary, main points recap, action items, next steps, practice exercises, discussion prompts.';

export const Schema = z.object({
    title: z.string().min(5).max(60).default('Key Takeaways').meta({
        description: "Main title",
    }),
    takeaways: z.array(z.string().min(10).max(150)).min(3).max(5).default([
        'Neural networks learn by adjusting weights through backpropagation',
        'Deep learning requires large datasets and computational resources',
        'Transfer learning allows us to leverage pre-trained models for new tasks',
        'Proper data preprocessing is crucial for model performance'
    ]).meta({
        description: "Key learning points from the lesson",
    }),
    nextStepsTitle: z.string().min(5).max(40).default('Next Steps').meta({
        description: "Title for next steps section",
    }),
    nextSteps: z.array(z.object({
        action: z.string().min(5).max(80).meta({
            description: "Action item or next step",
        }),
        description: z.string().min(10).max(120).meta({
            description: "Brief description of the action",
        }),
    })).min(2).max(3).default([
        { action: 'Practice Exercise', description: 'Build a simple neural network using TensorFlow Playground' },
        { action: 'Further Reading', description: 'Explore the recommended resources and documentation' },
        { action: 'Discussion', description: 'Share your insights and questions with the class' }
    ]).meta({
        description: "Actionable next steps for students",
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
                
                <div className="relative z-10 h-full flex flex-col p-12 lg:p-16 pr-20 pb-20">
                    <h1 className="font-intel-light text-5xl font-bold text-[#C81326] mb-6 leading-tight">{data?.title || 'Key Takeaways'}</h1>
                    <div className="w-24 h-1 bg-[#FF5662] mb-8"></div>
                    
                    {/* Key Takeaways Section */}
                    <div className="mb-10">
                        <ul className="space-y-4">
                            {data?.takeaways && data.takeaways.map((takeaway, index) => (
                                <li key={index} className="flex items-start gap-4">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-red-600 to-pink-500 flex items-center justify-center mt-1">
                                        <span className="font-intel-light text-lg font-bold text-white">{index + 1}</span>
                                    </div>
                                    <span className="font-intel-regular text-lg text-gray-800 leading-relaxed flex-1">{takeaway}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Next Steps Section */}
                    <div className="mt-auto">
                        <h2 className="font-intel-light text-3xl font-bold text-[#C81326] mb-6">{data?.nextStepsTitle || 'Next Steps'}</h2>
                        <div className="grid grid-cols-3 gap-4">
                            {data?.nextSteps && data.nextSteps.map((step, index) => (
                                <div key={index} className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-5 border-2 border-red-200">
                                    <div className="font-intel-light text-lg font-semibold text-[#C81326] mb-2">{step.action}</div>
                                    <div className="font-intel-regular text-base text-gray-600 leading-relaxed">{step.description}</div>
                                </div>
                            ))}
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
