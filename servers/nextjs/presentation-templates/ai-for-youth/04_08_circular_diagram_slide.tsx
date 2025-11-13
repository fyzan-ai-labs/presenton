import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-circular-diagram-slide';
export const layoutName = 'AI For Youth Circular Diagram';
export const layoutDescription = 'A slide with transition theme background, section heading, subsection heading, and circular diagram with interconnected nodes showing relationships between concepts. This is a section content slide for showing cyclical or interconnected ideas. Use for: Interconnected concepts, cycles, circular processes, relationship diagrams, connected ideas.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Deep Learning Components').meta({
        description: "Main title of the slide",
    }),
    centerConcept: z.string().min(3).max(30).default('Deep Learning').meta({
        description: "Central concept or element",
    }),
    elements: z.array(z.object({
        label: z.string().min(3).max(40).meta({
            description: "Element label",
        }),
        description: z.string().min(10).max(80).meta({
            description: "Brief description",
        }),
    })).min(4).max(6).default([
        { label: 'Data', description: 'Large datasets for training models' },
        { label: 'Architecture', description: 'Neural network structure and layers' },
        { label: 'Training', description: 'Learning from data using optimization' },
        { label: 'Evaluation', description: 'Testing model performance' },
        { label: 'Deployment', description: 'Implementing models in production' },
        { label: 'Iteration', description: 'Continuous improvement cycle' }
    ]).meta({
        description: "Elements surrounding the center",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    const elements = data?.elements || [];
    const angleStep = 360 / elements.length;
    
    return (
        <>
            <IntelFonts />
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden"
            >
                {/* Red Border Frame - 48px only on right and bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
                <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>
                
                <div className="h-full flex flex-col p-10 pr-20 pb-20">
                    <div className="mb-4">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326]">{data?.title || 'Deep Learning Components'}</h1>
                        <div className="w-20 h-1 bg-[#FF5662] mt-3"></div>
                    </div>
                    <div className="flex-1 relative flex items-center justify-center">
                        <div className="w-28 h-28 bg-[#C81326] rounded-full flex items-center justify-center shadow-xl z-10">
                            <span className="font-intel-light text-lg font-semibold text-white text-center px-2">{data?.centerConcept || 'Deep Learning'}</span>
                        </div>
                        {elements.map((element, index) => {
                            const angle = (angleStep * index - 90) * (Math.PI / 180);
                            const radius = 200;
                            const x = Math.cos(angle) * radius;
                            const y = Math.sin(angle) * radius;
                            return (
                                <div key={index} className="absolute" style={{ transform: `translate(${x}px, ${y}px)` }}>
                                    <div className="bg-gradient-to-br from-red-50 to-pink-50 border-2 border-red-200 rounded-lg p-2.5 w-52 min-h-[90px] shadow-lg flex flex-col">
                                        <div className="flex items-center gap-2 mb-1.5">
                                            <div className="w-6 h-6 bg-[#C81326] rounded-full flex items-center justify-center flex-shrink-0">
                                                <span className="text-white font-bold text-xs">{index + 1}</span>
                                            </div>
                                            <h3 className="font-intel-light text-lg font-semibold text-[#C81326] leading-tight">{element.label}</h3>
                                        </div>
                                        <p className="font-intel-regular text-base text-gray-600 leading-snug">{element.description}</p>
                                    </div>
                                    <svg className="absolute top-1/2 left-1/2 w-full h-full -z-10" style={{ transform: `translate(-50%, -50%)` }}>
                                        <line x1="0" y1="0" x2={-x} y2={-y} className="stroke-[#C81326]" strokeWidth="2" strokeDasharray="5,5" opacity="0.3" />
                                    </svg>
                                </div>
                            );
                        })}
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
