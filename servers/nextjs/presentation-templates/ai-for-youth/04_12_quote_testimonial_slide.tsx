import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-quote-testimonial-slide';
export const layoutName = 'AI For Youth Quote/Testimonial';
export const layoutDescription = 'A slide with transition theme background, section heading, subsection heading, large quote text with quotation marks, and attribution with author name and title. This is a section content slide for impactful quotes. Use for: Testimonials, quotes, expert opinions, social proof, inspirational messages, endorsements.';

export const Schema = z.object({
    quote: z.string().min(20).max(250).default('The AI For Youth program has transformed how our students approach technology, enabling them to think critically and creatively about AI solutions. This initiative is preparing them for the future.').meta({
        description: "The quote or testimonial text",
    }),
    author: z.string().min(3).max(60).default('Dr. James Wilson').meta({
        description: "Name of the person being quoted",
    }),
    authorTitle: z.string().min(5).max(100).default('Director of Education, Lincoln High School').meta({
        description: "Title, role, or company of the person",
    }),
    context: z.string().min(5).max(80).default('Educator Testimonial').meta({
        description: "Optional context or category for the quote",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    const getInitials = (name: string) => {
        return name.split(' ').map(word => word.charAt(0).toUpperCase()).join('').slice(0, 2);
    };

    const authorInitials = getInitials(data?.author || 'JW');

    return (
        <>
            <IntelFonts />
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-gradient-to-br from-red-50 to-pink-50 relative z-20 mx-auto overflow-hidden"
            >
                {/* Red Border Frame - 48px only on right and bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
                <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>

                {/* Background Elements */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 right-20 text-[#C81326]" style={{ fontSize: '200px', lineHeight: '1' }}>"</div>
                    <div className="absolute bottom-20 left-20 text-[#C81326]" style={{ fontSize: '200px', lineHeight: '1', transform: 'rotate(180deg)' }}>"</div>
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-center items-center p-12 lg:p-20">
                    {/* Context Badge */}
                    <div className="bg-gradient-to-r from-red-600 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-8">
                        {data?.context || 'Educator Testimonial'}
                    </div>

                    {/* Quote */}
                    <div className="max-w-4xl text-center mb-10">
                        <p className="font-intel-light text-5xl font-bold text-gray-800 leading-relaxed italic">
                            "{data?.quote || 'The AI For Youth program has transformed how our students approach technology, enabling them to think critically and creatively about AI solutions. This initiative is preparing them for the future.'}"
                        </p>
                    </div>

                    {/* Divider */}
                    <div className="w-32 h-1 bg-gradient-to-r from-red-600 to-pink-500 mb-8"></div>

                    {/* Author Section */}
                    <div className="flex items-center gap-4">
                        {/* Author Avatar */}
                        <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-xl">
                                {authorInitials}
                            </span>
                        </div>

                        {/* Author Info */}
                        <div className="text-left">
                            <div className="font-intel-light text-lg font-semibold text-[#C81326]">
                                {data?.author || 'Dr. James Wilson'}
                            </div>
                            <div className="font-intel-regular text-base text-gray-600">
                                {data?.authorTitle || 'Director of Education, Lincoln High School'}
                            </div>
                        </div>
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
