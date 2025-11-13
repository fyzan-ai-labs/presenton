import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-layer-architecture-slide';
export const layoutName = 'AI For Youth Layer Architecture';
export const layoutDescription = 'A slide with transition theme background, architecture title, and stacked layer visualization with descriptions. This is an educational content slide for teaching network architectures layer by layer. Use for: Network architecture, layer breakdown, model structure, architecture explanation, layer-by-layer analysis.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('CNN Architecture Breakdown').meta({
        description: "Main title describing the architecture",
    }),
    subtitle: z.string().min(10).max(150).default('Layer-by-layer structure of a convolutional neural network').meta({
        description: "Subtitle providing context",
    }),
    layers: z.array(z.object({
        name: z.string().min(3).max(50).meta({
            description: "Layer name/type",
        }),
        specs: z.string().min(5).max(100).meta({
            description: "Layer specifications (dimensions, filters, etc.)",
        }),
        purpose: z.string().min(10).max(150).meta({
            description: "What this layer does",
        }),
    })).min(4).max(7).default([
        {
            name: 'Input Layer',
            specs: '224×224×3 RGB image',
            purpose: 'Receives raw pixel values from the input image'
        },
        {
            name: 'Conv Layer 1',
            specs: '32 filters, 3×3 kernel, ReLU',
            purpose: 'Extracts low-level features like edges and textures'
        },
        {
            name: 'Max Pooling',
            specs: '2×2 pool size',
            purpose: 'Reduces spatial dimensions while preserving important features'
        },
        {
            name: 'Conv Layer 2',
            specs: '64 filters, 3×3 kernel, ReLU',
            purpose: 'Learns more complex patterns from previous features'
        },
        {
            name: 'Flatten Layer',
            specs: 'Converts to 1D vector',
            purpose: 'Prepares data for fully connected layers'
        },
        {
            name: 'Dense Layer',
            specs: '128 neurons, ReLU',
            purpose: 'Learns high-level combinations of features'
        },
        {
            name: 'Output Layer',
            specs: '10 neurons, Softmax',
            purpose: 'Produces probability distribution over classes'
        }
    ]).meta({
        description: "List of layers in the architecture",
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
                    <div className="mb-6">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'CNN Architecture Breakdown'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-3"></div>
                        <p className="font-intel-regular text-base text-gray-600 mt-3">
                            {data?.subtitle || 'Layer-by-layer structure of a convolutional neural network'}
                        </p>
                    </div>

                    {/* Layers Stack */}
                    <div className="flex-1 overflow-y-auto space-y-3">
                        {data?.layers && data.layers.length > 0 ? (
                            data.layers.map((layer, index) => (
                                <div 
                                    key={index} 
                                    className="relative"
                                >
                                    {/* Layer Card */}
                                    <div className="bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 rounded-lg p-4 shadow-md">
                                        <div className="flex items-start gap-4">
                                            {/* Layer Number */}
                                            <div className="flex-shrink-0 w-12 h-12 bg-[#C81326] rounded-full flex items-center justify-center shadow-md">
                                                <span className="text-white font-bold text-lg">
                                                    {index + 1}
                                                </span>
                                            </div>
                                            
                                            {/* Layer Info */}
                                            <div className="flex-1">
                                                <div className="flex items-baseline gap-3 mb-2">
                                                    <h3 className="font-intel-light text-lg font-semibold text-[#C81326]">
                                                        {layer.name}
                                                    </h3>
                                                    <span className="font-mono text-sm text-gray-600">
                                                        {layer.specs}
                                                    </span>
                                                </div>
                                                <p className="font-intel-regular text-base text-gray-700 leading-snug">
                                                    {layer.purpose}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Arrow between layers */}
                                    {index < (data.layers?.length || 0) - 1 && (
                                        <div className="flex justify-center my-1">
                                            <svg className="w-6 h-6 text-[#FF5662]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                            </svg>
                                        </div>
                                    )}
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
