import React from 'react';
import * as z from "zod";

export const layoutId = 'intel-circular-diagram-slide';
export const layoutName = 'Intel Circular Diagram';
export const layoutDescription = 'Display interconnected concepts in a circular diagram layout';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Technology Ecosystem').meta({
        description: "Main title of the slide",
    }),
    centerConcept: z.string().min(3).max(30).default('Intel Core').meta({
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
        { label: 'Cloud Computing', description: 'Scalable infrastructure solutions' },
        { label: 'Edge Computing', description: 'Real-time processing at the edge' },
        { label: 'AI & ML', description: 'Intelligent acceleration capabilities' },
        { label: 'Security', description: 'Hardware-level protection' },
        { label: 'Networking', description: 'High-speed connectivity' },
        { label: 'Analytics', description: 'Data-driven insights' }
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
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
            <div className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>
                <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-blue-600 to-cyan-500"></div>
                <div className="h-full flex flex-col p-12">
                    <div className="mb-6">
                        <h1 className="text-5xl font-bold text-gray-900">{data?.title || 'Technology Ecosystem'}</h1>
                        <div className="w-24 h-1 bg-blue-600 mt-4"></div>
                    </div>
                    <div className="flex-1 relative flex items-center justify-center">
                        <div className="w-40 h-40 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center shadow-xl z-10">
                            <span className="text-white font-bold text-2xl text-center px-4">{data?.centerConcept || 'Intel Core'}</span>
                        </div>
                        {elements.map((element, index) => {
                            const angle = (angleStep * index - 90) * (Math.PI / 180);
                            const radius = 220;
                            const x = Math.cos(angle) * radius;
                            const y = Math.sin(angle) * radius;
                            return (
                                <div key={index} className="absolute" style={{ transform: `translate(${x}px, ${y}px)` }}>
                                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-xl p-4 w-56 shadow-lg">
                                        <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center mb-2">
                                            <span className="text-white font-bold text-sm">{index + 1}</span>
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">{element.label}</h3>
                                        <p className="text-sm text-gray-600">{element.description}</p>
                                    </div>
                                    <svg className="absolute top-1/2 left-1/2 w-full h-full -z-10" style={{ transform: `translate(-50%, -50%)` }}>
                                        <line x1="0" y1="0" x2={-x} y2={-y} stroke="#0071c5" strokeWidth="2" strokeDasharray="5,5" opacity="0.3" />
                                    </svg>
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-4"><span className="text-blue-600 font-bold text-base tracking-wider">INTEL</span></div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
