import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-mathematical-formula-slide';
export const layoutName = 'AI For Youth Mathematical Formula';
export const layoutDescription = 'A slide with transition theme background, formula title, mathematical equations, and detailed explanation. This is an educational content slide for teaching mathematical concepts and formulas. Use for: Mathematical foundations, equations, formulas, theoretical concepts, mathematical explanations.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Gradient Descent Formula').meta({
        description: "Main title describing the formula",
    }),
    formulaName: z.string().min(3).max(80).default('Weight Update Rule').meta({
        description: "Name or label for the formula",
    }),
    formula: z.string().min(5).max(200).default('θ = θ - α ∇J(θ)').meta({
        description: "The mathematical formula (use Unicode symbols)",
    }),
    explanation: z.string().min(20).max(400).default('Where θ represents the parameters (weights), α is the learning rate, and ∇J(θ) is the gradient of the cost function. This formula updates weights in the direction that reduces the loss function, enabling the network to learn from data.').meta({
        description: "Explanation of the formula and its components",
    }),
    variables: z.array(z.object({
        symbol: z.string().min(1).max(20).meta({
            description: "Variable symbol",
        }),
        description: z.string().min(5).max(100).meta({
            description: "Description of the variable",
        }),
    })).min(2).max(5).default([
        { symbol: 'θ (theta)', description: 'Model parameters/weights to be optimized' },
        { symbol: 'α (alpha)', description: 'Learning rate - controls step size' },
        { symbol: '∇J(θ)', description: 'Gradient of cost function with respect to θ' }
    ]).meta({
        description: "List of variables and their meanings",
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
                    <div className="mb-8">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'Gradient Descent Formula'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-4"></div>
                    </div>

                    {/* Formula Display */}
                    <div className="mb-8">
                        <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-8 border-2 border-red-200 shadow-lg">
                            <h2 className="font-intel-light text-lg font-semibold text-[#C81326] mb-4 text-center">
                                {data?.formulaName || 'Weight Update Rule'}
                            </h2>
                            <div className="font-mono text-4xl text-gray-800 text-center font-bold">
                                {data?.formula || 'θ = θ - α ∇J(θ)'}
                            </div>
                        </div>
                    </div>

                    {/* Explanation */}
                    <div className="mb-6">
                        <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                            {data?.explanation || 'Where θ represents the parameters (weights), α is the learning rate, and ∇J(θ) is the gradient of the cost function. This formula updates weights in the direction that reduces the loss function, enabling the network to learn from data.'}
                        </p>
                    </div>

                    {/* Variables Legend */}
                    <div className="space-y-3">
                        <h3 className="font-intel-light text-lg font-semibold text-[#C81326] mb-3">
                            Variables:
                        </h3>
                        {data?.variables && data.variables.length > 0 ? (
                            data.variables.map((variable, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <div className="font-mono font-bold text-lg text-[#C81326] min-w-[120px]">
                                        {variable.symbol}
                                    </div>
                                    <div className="font-intel-regular text-base text-gray-700 leading-relaxed">
                                        {variable.description}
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
