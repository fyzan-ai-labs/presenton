import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-resources-tools-slide';
export const layoutName = 'AI For Youth Resources & Tools';
export const layoutDescription = 'A slide with transition theme background, section heading, and multi-column layout showcasing learning resources, tools, platforms, and materials. This is a section content slide for resource discovery. Use for: Learning resources, recommended tools, platforms, software, datasets, libraries, educational materials, helpful links.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Learning Resources & Tools').meta({
        description: "Main title of the slide",
    }),
    subtitle: z.string().min(5).max(100).default('Essential platforms and resources to enhance your AI learning journey').meta({
        description: "Subtitle",
    }),
    resources: z.array(z.object({
        name: z.string().min(3).max(40).meta({
            description: "Resource or tool name",
        }),
        category: z.string().min(3).max(30).meta({
            description: "Category (e.g., 'Platform', 'Library', 'Dataset', 'Tool')",
        }),
        description: z.string().min(10).max(100).meta({
            description: "Brief description of the resource",
        }),
        features: z.array(z.string().min(5).max(60)).min(2).max(4).meta({
            description: "Key features or capabilities",
        }),
        highlighted: z.boolean().default(false).meta({
            description: "Is this a highlighted/recommended resource",
        }),
    })).min(2).max(3).default([
        {
            name: 'TensorFlow Playground',
            category: 'Interactive Tool',
            description: 'Visual, interactive tool for understanding neural networks',
            features: [
                'No coding required',
                'Real-time visualization',
                'Experiment with parameters',
                'Perfect for beginners'
            ],
            highlighted: true
        },
        {
            name: 'Kaggle',
            category: 'Platform',
            description: 'Data science competition platform with datasets and notebooks',
            features: [
                'Free datasets',
                'Community notebooks',
                'Competitions for practice',
                'GPU access available'
            ],
            highlighted: false
        },
        {
            name: 'Google Colab',
            category: 'Development Environment',
            description: 'Free cloud-based Jupyter notebook environment',
            features: [
                'Free GPU/TPU access',
                'Pre-installed libraries',
                'Easy sharing',
                'No setup required'
            ],
            highlighted: false
        }
    ]).meta({
        description: "Learning resources and tools",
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
                
                <div className="h-full flex flex-col p-12">
                    <div className="mb-8 text-center">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] mb-3">{data?.title || 'Learning Resources & Tools'}</h1>
                        <div className="w-24 h-1 bg-[#FF5662] mx-auto mb-3"></div>
                        <p className="font-intel-regular text-base text-gray-600">{data?.subtitle || 'Essential platforms and resources to enhance your AI learning journey'}</p>
                    </div>
                    <div className="flex-1 flex gap-6 items-stretch">
                        {data?.resources && data.resources.map((resource, index) => (
                            <div key={index} className={`flex-1 rounded-2xl overflow-hidden flex flex-col ${resource.highlighted ? 'bg-gradient-to-br from-red-600 to-pink-500 shadow-2xl scale-105' : 'bg-white border-2 border-gray-200'}`}>
                                {resource.highlighted && (
                                    <div className="bg-[#FF5662] text-white text-center py-2 font-bold text-sm">RECOMMENDED</div>
                                )}
                                <div className={`p-6 ${resource.highlighted ? 'text-white' : 'text-gray-900'}`}>
                                    <h2 className="font-intel-light text-2xl font-semibold mb-2">{resource.name}</h2>
                                    <div className={`font-intel-regular text-sm font-semibold mb-3 ${resource.highlighted ? 'text-white/90' : 'text-red-600'}`}>{resource.category}</div>
                                    <p className={`font-intel-regular text-base mb-4 ${resource.highlighted ? 'text-white/90' : 'text-gray-600'}`}>{resource.description}</p>
                                </div>
                                <div className={`flex-1 p-6 pt-0 ${resource.highlighted ? 'text-white' : ''}`}>
                                    <ul className="space-y-3">
                                        {resource.features.map((feature, fIndex) => (
                                            <li key={fIndex} className="flex items-start gap-2">
                                                <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${resource.highlighted ? 'bg-white/20' : 'bg-red-100'}`}>
                                                    <span className={`text-xs font-bold ${resource.highlighted ? 'text-white' : 'text-red-600'}`}>✓</span>
                                                </div>
                                                <span className="font-intel-regular text-base leading-relaxed">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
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
