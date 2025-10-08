import React from 'react';
import * as z from "zod";

export const layoutId = 'intel-call-to-action-slide';
export const layoutName = 'Intel Call to Action';
export const layoutDescription = 'Compelling call-to-action slide with prominent messaging';

export const Schema = z.object({
    headline: z.string().min(5).max(60).default('Ready to Transform Your Business?').meta({
        description: "Main headline",
    }),
    subheadline: z.string().min(10).max(150).default('Join thousands of companies already leveraging Intel technology for unprecedented performance and innovation').meta({
        description: "Supporting subheadline",
    }),
    ctaButtons: z.array(z.object({
        text: z.string().min(3).max(40).meta({
            description: "Button text",
        }),
        description: z.string().min(5).max(80).meta({
            description: "Button description",
        }),
    })).min(2).max(3).default([
        { text: 'Get Started Today', description: 'Start your free trial with no commitment' },
        { text: 'Schedule a Demo', description: 'See our solutions in action' },
        { text: 'Contact Sales', description: 'Talk to our expert team' }
    ]).meta({
        description: "Call-to-action buttons",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
            <div className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden" style={{ background: 'linear-gradient(135deg, #0071c5 0%, #0054a6 100%)', fontFamily: 'Inter, sans-serif' }}>
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -mr-48 -mt-48"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400 rounded-full -ml-48 -mb-48"></div>
                </div>
                <div className="relative z-10 h-full flex flex-col justify-center items-center p-12 lg:p-20 text-center">
                    <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">{data?.headline || 'Ready to Transform Your Business?'}</h1>
                    <div className="w-32 h-1 bg-cyan-400 mb-8"></div>
                    <p className="text-2xl text-blue-100 mb-12 max-w-3xl leading-relaxed">{data?.subheadline || 'Join thousands of companies already leveraging Intel technology for unprecedented performance and innovation'}</p>
                    <div className="flex flex-wrap gap-6 justify-center">
                        {data?.ctaButtons && data.ctaButtons.map((button, index) => (
                            <div key={index} className="bg-white rounded-xl p-6 shadow-xl hover:shadow-2xl transition-shadow min-w-[280px]">
                                <div className="text-2xl font-bold text-blue-600 mb-2">{button.text}</div>
                                <div className="text-sm text-gray-600">{button.description}</div>
                            </div>
                        ))}
                    </div>
                    <div className="absolute bottom-8 text-white/80 text-base font-semibold tracking-wider">INTEL</div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
