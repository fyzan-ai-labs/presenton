import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-definition-examples-slide';
export const layoutName = 'AI For Youth Definition with Examples';
export const layoutDescription = 'A slide with transition theme background, term title, formal definition, and practical examples. This is an educational content slide for teaching terminology and concepts with real-world context. Use for: Vocabulary, terminology, definitions, concept introduction with examples, glossary terms.';

export const Schema = z.object({
    term: z.string().min(2).max(50).default('Overfitting').meta({
        description: "Term being defined",
    }),
    definition: z.string().min(20).max(300).default('Overfitting occurs when a machine learning model learns the training data too well, including its noise and outliers, resulting in poor performance on new, unseen data. The model becomes too complex and fails to generalize.').meta({
        description: "Formal definition of the term",
    }),
    examples: z.array(z.object({
        title: z.string().min(3).max(60).meta({
            description: "Example title or scenario",
        }),
        description: z.string().min(10).max(150).meta({
            description: "Example description",
        }),
    })).min(2).max(4).default([
        {
            title: 'Image Classification',
            description: 'A model memorizes specific training images instead of learning general features, failing on new images'
        },
        {
            title: 'Test Performance Gap',
            description: 'Model achieves 99% accuracy on training data but only 70% on test data - a clear sign of overfitting'
        },
        {
            title: 'Too Many Parameters',
            description: 'Using a complex deep network with millions of parameters on a small dataset of only 1000 examples'
        }
    ]).meta({
        description: "Real-world examples illustrating the term",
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
                    {/* Header - Term */}
                    <div className="mb-8">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.term || 'Overfitting'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-4"></div>
                    </div>

                    {/* Definition Box */}
                    <div className="mb-8">
                        <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6 border-l-4 border-[#C81326] shadow-md">
                            <h2 className="font-intel-light text-lg font-semibold text-[#C81326] mb-3">
                                Definition
                            </h2>
                            <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                                {data?.definition || 'Overfitting occurs when a machine learning model learns the training data too well, including its noise and outliers, resulting in poor performance on new, unseen data. The model becomes too complex and fails to generalize.'}
                            </p>
                        </div>
                    </div>

                    {/* Examples Section */}
                    <div className="flex-1">
                        <h2 className="font-intel-light text-lg font-semibold text-[#C81326] mb-4">
                            Examples:
                        </h2>
                        <div className="space-y-4">
                            {data?.examples && data.examples.length > 0 ? (
                                data.examples.map((example, index) => (
                                    <div key={index} className="flex gap-4 items-start">
                                        {/* Number Badge */}
                                        <div className="flex-shrink-0 w-8 h-8 bg-[#C81326] rounded-full flex items-center justify-center shadow-md">
                                            <span className="text-white font-bold text-sm">
                                                {index + 1}
                                            </span>
                                        </div>
                                        
                                        {/* Example Content */}
                                        <div className="flex-1">
                                            <h3 className="font-intel-light text-lg font-semibold text-gray-800 mb-1">
                                                {example.title}
                                            </h3>
                                            <p className="font-intel-regular text-base text-gray-600 leading-relaxed">
                                                {example.description}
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
