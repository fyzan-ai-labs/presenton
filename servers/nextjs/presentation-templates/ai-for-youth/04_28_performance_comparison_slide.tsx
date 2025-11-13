import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-performance-comparison-slide';
export const layoutName = 'AI For Youth Performance Comparison';
export const layoutDescription = 'A slide with transition theme background, comparison title, and table comparing different models or approaches. This is an educational content slide for benchmarking and analysis. Use for: Model comparison, benchmarking, performance analysis, accuracy comparison, architecture comparison, evaluation metrics.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Model Performance Comparison').meta({
        description: "Main title of the slide",
    }),
    subtitle: z.string().min(10).max(150).default('Comparing popular CNN architectures on ImageNet').meta({
        description: "Context for the comparison",
    }),
    models: z.array(z.object({
        name: z.string().min(3).max(40).meta({
            description: "Model name",
        }),
        accuracy: z.string().min(3).max(20).meta({
            description: "Accuracy metric",
        }),
        parameters: z.string().min(2).max(20).meta({
            description: "Number of parameters",
        }),
        speed: z.string().min(2).max(30).meta({
            description: "Training or inference speed",
        }),
    })).min(3).max(6).default([
        {
            name: 'AlexNet',
            accuracy: '63.3%',
            parameters: '61M',
            speed: 'Fast'
        },
        {
            name: 'VGG-16',
            accuracy: '71.5%',
            parameters: '138M',
            speed: 'Slow'
        },
        {
            name: 'ResNet-50',
            accuracy: '76.2%',
            parameters: '25M',
            speed: 'Medium'
        },
        {
            name: 'Inception-v3',
            accuracy: '78.8%',
            parameters: '24M',
            speed: 'Medium'
        },
        {
            name: 'EfficientNet-B0',
            accuracy: '77.1%',
            parameters: '5M',
            speed: 'Very Fast'
        }
    ]).meta({
        description: "Models to compare",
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
                            {data?.title || 'Model Performance Comparison'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-4"></div>
                        <p className="font-intel-regular text-base text-gray-600 mt-4">
                            {data?.subtitle || 'Comparing popular CNN architectures on ImageNet'}
                        </p>
                    </div>

                    {/* Comparison Table */}
                    <div className="flex-1 overflow-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-[#C81326]">
                                    <th className="font-intel-light text-lg font-semibold text-white p-4 text-left border-r-2 border-white">
                                        Model
                                    </th>
                                    <th className="font-intel-light text-lg font-semibold text-white p-4 text-center border-r-2 border-white">
                                        Accuracy
                                    </th>
                                    <th className="font-intel-light text-lg font-semibold text-white p-4 text-center border-r-2 border-white">
                                        Parameters
                                    </th>
                                    <th className="font-intel-light text-lg font-semibold text-white p-4 text-center">
                                        Speed
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {data?.models && data.models.length > 0 ? (
                                    data.models.map((model, index) => (
                                        <tr 
                                            key={index}
                                            className={index % 2 === 0 ? 'bg-red-50' : 'bg-white'}
                                        >
                                            <td className="font-intel-light text-lg font-semibold text-gray-800 p-4 border-b border-gray-200">
                                                {model.name}
                                            </td>
                                            <td className="font-intel-regular text-base text-gray-700 p-4 text-center border-b border-gray-200">
                                                {model.accuracy}
                                            </td>
                                            <td className="font-intel-regular text-base text-gray-700 p-4 text-center border-b border-gray-200">
                                                {model.parameters}
                                            </td>
                                            <td className="font-intel-regular text-base text-gray-700 p-4 text-center border-b border-gray-200">
                                                {model.speed}
                                            </td>
                                        </tr>
                                    ))
                                ) : null}
                            </tbody>
                        </table>
                    </div>

                    {/* Note */}
                    <div className="mt-6 flex items-start gap-2 text-gray-600">
                        <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="font-intel-regular text-base leading-relaxed">
                            Performance metrics vary based on dataset, hardware, and implementation details
                        </p>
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
