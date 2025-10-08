import React from 'react';
import * as z from "zod";

export const layoutId = 'intel-quote-testimonial-slide';
export const layoutName = 'Intel Quote/Testimonial';
export const layoutDescription = 'Feature an impactful quote or testimonial with attribution';

export const Schema = z.object({
    quote: z.string().min(20).max(250).default('Intel\'s innovation has transformed our infrastructure, enabling us to process data 10x faster while reducing costs by 40%. This technology is a game-changer for our industry.').meta({
        description: "The quote or testimonial text",
    }),
    author: z.string().min(3).max(60).default('Dr. Maria Rodriguez').meta({
        description: "Name of the person being quoted",
    }),
    authorTitle: z.string().min(5).max(100).default('Chief Technology Officer, Global Tech Solutions').meta({
        description: "Title, role, or company of the person",
    }),
    context: z.string().min(5).max(80).default('Customer Success Story').meta({
        description: "Optional context or category for the quote",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    const getInitials = (name: string) => {
        return name.split(' ').map(word => word.charAt(0).toUpperCase()).join('').slice(0, 2);
    };

    const authorInitials = getInitials(data?.author || 'MR');

    return (
        <>
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
                rel="stylesheet"
            />
            
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
                style={{
                    background: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%)',
                    fontFamily: 'Inter, sans-serif'
                }}
            >
                {/* Intel Blue Header Bar */}
                <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-blue-600 to-cyan-500"></div>

                {/* Background Elements */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 right-20 text-blue-600" style={{ fontSize: '200px', lineHeight: '1' }}>"</div>
                    <div className="absolute bottom-20 left-20 text-blue-600" style={{ fontSize: '200px', lineHeight: '1', transform: 'rotate(180deg)' }}>"</div>
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-center items-center p-12 lg:p-20">
                    {/* Context Badge */}
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-8">
                        {data?.context || 'Customer Success Story'}
                    </div>

                    {/* Quote */}
                    <div className="max-w-4xl text-center mb-10">
                        <p className="text-3xl lg:text-4xl font-semibold text-gray-800 leading-relaxed italic">
                            "{data?.quote || 'Intel\'s innovation has transformed our infrastructure, enabling us to process data 10x faster while reducing costs by 40%. This technology is a game-changer for our industry.'}"
                        </p>
                    </div>

                    {/* Divider */}
                    <div className="w-32 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mb-8"></div>

                    {/* Author Section */}
                    <div className="flex items-center gap-4">
                        {/* Author Avatar */}
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-xl">
                                {authorInitials}
                            </span>
                        </div>

                        {/* Author Info */}
                        <div className="text-left">
                            <div className="text-2xl font-bold text-gray-900">
                                {data?.author || 'Dr. Maria Rodriguez'}
                            </div>
                            <div className="text-lg text-gray-600">
                                {data?.authorTitle || 'Chief Technology Officer, Global Tech Solutions'}
                            </div>
                        </div>
                    </div>

                    {/* Footer Branding */}
                    <div className="absolute bottom-8 left-12">
                        <span className="text-blue-600 font-bold text-base tracking-wider">
                            INTEL
                        </span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
