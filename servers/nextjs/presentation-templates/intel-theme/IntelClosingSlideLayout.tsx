import React from 'react';
import * as z from "zod";

export const layoutId = 'intel-closing-slide';
export const layoutName = 'Intel Closing Slide';
export const layoutDescription = 'Professional closing slide with call-to-action and contact information';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Thank You').meta({
        description: "Closing title",
    }),
    message: z.string().min(10).max(150).default('Together, we innovate for a better tomorrow').meta({
        description: "Closing message or tagline",
    }),
    callToAction: z.string().min(5).max(80).default('Let\'s shape the future of technology together').meta({
        description: "Call to action text",
    }),
    contactInfo: z.string().min(5).max(100).default('contact@intel.com | www.intel.com').meta({
        description: "Contact information",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
                rel="stylesheet"
            />
            
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
                style={{
                    background: 'linear-gradient(135deg, #0071c5 0%, #0054a6 100%)',
                    fontFamily: 'Inter, sans-serif'
                }}
            >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -mr-48 -mt-48"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full -ml-48 -mb-48"></div>
                    <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-400 rounded-full -ml-32 -mt-32"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-center items-center p-12 lg:p-20 text-center">
                    {/* Intel Logo/Branding */}
                    <div className="text-white text-3xl font-bold tracking-widest mb-12">
                        INTEL
                    </div>

                    {/* Main Title */}
                    <h1 className="text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                        {data?.title || 'Thank You'}
                    </h1>

                    {/* Accent Line */}
                    <div className="w-32 h-1 bg-cyan-400 mb-8"></div>

                    {/* Message */}
                    <p className="text-2xl lg:text-3xl text-blue-100 mb-8 max-w-3xl leading-relaxed">
                        {data?.message || 'Together, we innovate for a better tomorrow'}
                    </p>

                    {/* Call to Action */}
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl px-8 py-4 border-2 border-white/20 mb-12">
                        <p className="text-xl text-white font-semibold">
                            {data?.callToAction || 'Let\'s shape the future of technology together'}
                        </p>
                    </div>

                    {/* Contact Info */}
                    <div className="text-blue-200 text-lg font-medium">
                        {data?.contactInfo || 'contact@intel.com | www.intel.com'}
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4">
                        <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-blue-300 rounded-full"></div>
                        <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
