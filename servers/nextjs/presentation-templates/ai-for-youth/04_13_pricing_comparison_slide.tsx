import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';

export const layoutId = 'ai-for-youth-pricing-comparison-slide';
export const layoutName = 'AI For Youth Pricing/Plans Comparison';
export const layoutDescription = 'A slide with transition theme background, section heading, subsection heading, and multi-column layout comparing pricing tiers with features, prices, and call-to-action buttons. This is a section content slide for pricing information. Use for: Pricing plans, product tiers, package comparisons, subscription options, cost breakdowns.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Program Options').meta({
        description: "Main title of the slide",
    }),
    subtitle: z.string().min(5).max(100).default('Flexible AI education solutions for different school needs').meta({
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
            name: 'Starter',
            price: '$499/school',
            features: [
                'Basic AI curriculum',
                'Online resources access',
                'Email support',
                'Monthly webinars'
            ],
            recommended: false
        },
        {
            name: 'Professional',
            price: '$1,999/school',
            features: [
                'Complete AI curriculum',
                'Hands-on workshops',
                'Priority support',
                'Quarterly mentor visits',
                'Student certification'
            ],
            recommended: true
        },
        {
            name: 'Enterprise',
            price: 'Contact Team',
            features: [
                'Custom curriculum development',
                'On-site training sessions',
                'Dedicated program manager',
                'Annual AI competition access',
                'Advanced analytics dashboard'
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
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden font-intel-text"
            >
                {/* Red Border Frame - 48px only on right and bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
                <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>
                
                <div className="h-full flex flex-col p-12">
                    <div className="mb-8 text-center">
                        <h1 className="text-5xl font-bold text-[#C81326] mb-3">{data?.title || 'Program Options'}</h1>
                        <div className="w-24 h-1 bg-[#FF5662] mx-auto mb-3"></div>
                        <p className="text-lg text-gray-600">{data?.subtitle || 'Flexible AI education solutions for different school needs'}</p>
                    </div>
                    <div className="flex-1 flex gap-6 items-stretch">
                        {data?.plans && data.plans.map((plan, index) => (
                            <div key={index} className={`flex-1 rounded-2xl overflow-hidden flex flex-col ${plan.recommended ? 'bg-gradient-to-br from-red-600 to-pink-500 shadow-2xl scale-105' : 'bg-white border-2 border-gray-200'}`}>
                                {plan.recommended && (
                                    <div className="bg-[#FF5662] text-white text-center py-2 font-bold text-sm">RECOMMENDED</div>
                                )}
                                <div className={`p-6 text-center ${plan.recommended ? 'text-white' : 'text-gray-900'}`}>
                                    <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>
                                    <div className="text-3xl font-extrabold mb-4">{plan.price}</div>
                                </div>
                                <div className={`flex-1 p-6 pt-0 ${plan.recommended ? 'text-white' : ''}`}>
                                    <ul className="space-y-3">
                                        {plan.features.map((feature, fIndex) => (
                                            <li key={fIndex} className="flex items-start gap-2">
                                                <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${plan.recommended ? 'bg-white/20' : 'bg-red-100'}`}>
                                                    <span className={`text-xs font-bold ${plan.recommended ? 'text-white' : 'text-red-600'}`}>✓</span>
                                                </div>
                                                <span className="text-sm leading-relaxed">{feature}</span>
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
