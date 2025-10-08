import React from 'react';
import * as z from "zod";

export const layoutId = 'intel-title-description-slide';
export const layoutName = 'Intel Title & Description';
export const layoutDescription = 'Clean slide with title and description text in Intel theme';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Advancing Technology').meta({
        description: "Main title of the slide",
    }),
    description: z.string().min(10).max(300).default('We are committed to creating world-changing technology that enriches the lives of every person on earth. Our innovations power cloud computing, artificial intelligence, and intelligent edge devices that are transforming industries worldwide.').meta({
        description: "Detailed description or main content of the slide",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
                rel="stylesheet"
            />
            
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden"
                style={{
                    fontFamily: 'Inter, sans-serif'
                }}
            >
                {/* Intel Blue Header Bar */}
                <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-blue-600 to-cyan-500"></div>

                {/* Content */}
                <div className="h-full flex flex-col justify-center items-center p-12 lg:p-20">
                    <div className="max-w-4xl text-center space-y-8">
                        {/* Title */}
                        <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                            {data?.title || 'Advancing Technology'}
                        </h1>

                        {/* Accent Line */}
                        <div className="w-24 h-1 bg-blue-600 mx-auto"></div>

                        {/* Description */}
                        <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed">
                            {data?.description || 'We are committed to creating world-changing technology that enriches the lives of every person on earth. Our innovations power cloud computing, artificial intelligence, and intelligent edge devices that are transforming industries worldwide.'}
                        </p>
                    </div>
                </div>

                {/* Bottom Intel Branding */}
                <div className="absolute bottom-8 left-12 text-blue-600 font-bold text-lg tracking-wider">
                    INTEL
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
