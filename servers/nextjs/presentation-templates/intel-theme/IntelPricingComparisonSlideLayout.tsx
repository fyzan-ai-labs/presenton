import React from 'react';
import * as z from "zod";

export const layoutId = 'intel-pricing-comparison-slide';
export const layoutName = 'Intel Pricing/Plans Comparison';
export const layoutDescription = 'Compare different pricing tiers or product plans side by side';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Choose Your Plan').meta({
        description: "Main title of the slide",
    }),
    subtitle: z.string().min(5).max(100).default('Flexible solutions designed to scale with your needs').meta({
        description: "Subtitle",
    }),
    plans: z.array(z.object({
        name: z.string().min(3).max(30).meta({
            description: "Plan name",
        }),
        price: z.string().min(1).max(30).meta({
            description: "Price (e.g., '$999/month', 'Custom')",
        }),
        features: z.array(z.string().min(5).max(80)).min(3).max(5).meta({
            description: "Key features",
        }),
        recommended: z.boolean().default(false).meta({
            description: "Is this the recommended plan",
        }),
    })).min(2).max(3).default([
        {
            name: 'Professional',
            price: '$2,499/month',
            features: [
                'Up to 100 cores',
                'Standard support',
                'Basic security features',
                '99.5% uptime SLA'
            ],
            recommended: false
        },
        {
            name: 'Enterprise',
            price: '$9,999/month',
            features: [
                'Up to 500 cores',
                'Priority 24/7 support',
                'Advanced security & compliance',
                '99.95% uptime SLA',
                'Dedicated account manager'
            ],
            recommended: true
        },
        {
            name: 'Custom',
            price: 'Contact Sales',
            features: [
                'Unlimited cores',
                'White-glove support',
                'Enterprise-grade security',
                '99.99% uptime SLA',
                'Custom integrations'
            ],
            recommended: false
        }
    ]).meta({
        description: "Pricing plans",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
            <div className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>
                <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-blue-600 to-cyan-500"></div>
                <div className="h-full flex flex-col p-12">
                    <div className="mb-8 text-center">
                        <h1 className="text-5xl font-bold text-gray-900 mb-3">{data?.title || 'Choose Your Plan'}</h1>
                        <div className="w-24 h-1 bg-blue-600 mx-auto mb-3"></div>
                        <p className="text-lg text-gray-600">{data?.subtitle || 'Flexible solutions designed to scale with your needs'}</p>
                    </div>
                    <div className="flex-1 flex gap-6 items-stretch">
                        {data?.plans && data.plans.map((plan, index) => (
                            <div key={index} className={`flex-1 rounded-2xl overflow-hidden flex flex-col ${plan.recommended ? 'bg-gradient-to-br from-blue-600 to-cyan-500 shadow-2xl scale-105' : 'bg-white border-2 border-gray-200'}`}>
                                {plan.recommended && (
                                    <div className="bg-cyan-400 text-blue-900 text-center py-2 font-bold text-sm">RECOMMENDED</div>
                                )}
                                <div className={`p-6 text-center ${plan.recommended ? 'text-white' : 'text-gray-900'}`}>
                                    <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>
                                    <div className="text-3xl font-extrabold mb-4">{plan.price}</div>
                                </div>
                                <div className={`flex-1 p-6 pt-0 ${plan.recommended ? 'text-white' : ''}`}>
                                    <ul className="space-y-3">
                                        {plan.features.map((feature, fIndex) => (
                                            <li key={fIndex} className="flex items-start gap-2">
                                                <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${plan.recommended ? 'bg-white/20' : 'bg-blue-100'}`}>
                                                    <span className={`text-xs font-bold ${plan.recommended ? 'text-white' : 'text-blue-600'}`}>✓</span>
                                                </div>
                                                <span className="text-sm leading-relaxed">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6"><span className="text-blue-600 font-bold text-base tracking-wider">INTEL</span></div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
