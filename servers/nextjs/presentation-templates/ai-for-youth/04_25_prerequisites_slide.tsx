import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-prerequisites-slide';
export const layoutName = 'AI For Youth Prerequisites';
export const layoutDescription = 'A slide with transition theme background, lesson title, and categorized prerequisite knowledge. This is an educational content slide for setting expectations about required background. Use for: Prerequisites, required knowledge, background needed, preparation, what students should know, entry requirements.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Before We Begin').meta({
        description: "Main title of the slide",
    }),
    subtitle: z.string().min(10).max(150).default('Prerequisites for this lesson').meta({
        description: "Subtitle providing context",
    }),
    categories: z.array(z.object({
        category: z.string().min(3).max(40).meta({
            description: "Category name (e.g., Mathematics, Programming)",
        }),
        items: z.array(z.string().min(5).max(100)).min(2).max(5).meta({
            description: "Prerequisite items in this category",
        }),
    })).min(2).max(4).default([
        {
            category: 'Mathematics',
            items: [
                'Linear algebra basics (vectors, matrices)',
                'Calculus fundamentals (derivatives, chain rule)',
                'Basic probability and statistics'
            ]
        },
        {
            category: 'Programming',
            items: [
                'Python programming fundamentals',
                'NumPy for numerical computing',
                'Basic understanding of functions and loops'
            ]
        },
        {
            category: 'Machine Learning',
            items: [
                'Supervised vs unsupervised learning',
                'Training and test datasets',
                'Overfitting and underfitting concepts'
            ]
        }
    ]).meta({
        description: "Categories of prerequisite knowledge",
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
                            {data?.title || 'Before We Begin'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-4"></div>
                        <p className="font-intel-regular text-base text-gray-600 mt-4">
                            {data?.subtitle || 'Prerequisites for this lesson'}
                        </p>
                    </div>

                    {/* Prerequisites Grid */}
                    <div className="flex-1 grid grid-cols-2 gap-6">
                        {data?.categories && data.categories.length > 0 ? (
                            data.categories.map((cat, index) => (
                                <div 
                                    key={index}
                                    className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-5 border-2 border-red-200 shadow-md"
                                >
                                    {/* Category Header */}
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-8 h-8 bg-[#C81326] rounded-lg flex items-center justify-center">
                                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                            </svg>
                                        </div>
                                        <h2 className="font-intel-light text-lg font-semibold text-[#C81326]">
                                            {cat.category}
                                        </h2>
                                    </div>
                                    
                                    {/* Items List */}
                                    <ul className="space-y-2">
                                        {cat.items.map((item, itemIndex) => (
                                            <li key={itemIndex} className="flex items-start gap-2">
                                                <span className="text-[#C81326] text-lg flex-shrink-0 mt-0.5">•</span>
                                                <span className="font-intel-regular text-base text-gray-700 leading-snug">
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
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
