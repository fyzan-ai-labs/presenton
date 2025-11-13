import React from 'react';
import * as z from "zod";
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-legal-disclaimer-slide';
export const layoutName = 'AI For Youth Legal Disclaimer';
export const layoutDescription = 'A slide with full background image and static legal disclaimer text overlay in white text. This is always the second slide after the intro, displaying standard legal and copyright information. Use for: Legal compliance, second slide only, mandatory disclaimer content.';

export const Schema = z.object({
    // No schema needed - static content
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <IntelFonts />
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
                style={{ backgroundColor: '#FF5662' }}
            >
                {/* Content */}
                <div className="h-full flex flex-col justify-start items-start px-20 pt-12 pb-16">
                    {/* Headline - Left aligned */}
                    <h1 className="font-intel-light text-5xl font-bold text-white mb-10 text-left">
                        Legal Disclaimers
                    </h1>
                    
                    {/* Disclaimer Text - Left aligned */}
                    <div className="text-white text-left max-w-4xl space-y-6">
                        <p className="font-intel-regular text-lg leading-relaxed">
                            The Intel® Digital Readiness Programs and Intel® AI for Youth program are developed by Intel Corporation.
                        </p>
                        
                        <p className="font-intel-regular text-base leading-relaxed">
                            © Intel Corporation. Intel, the Intel logo, and other Intel marks are trademarks of Intel Corporation or its subsidiaries. Other names and brands may be claimed as the property of others. All rights reserved. Program dates and lesson plans are subject to change.
                        </p>
                        
                        <p className="font-intel-regular text-base leading-relaxed">
                            Intel technologies may require enabled hardware, software, or service activation.
                        </p>
                        
                        <p className="font-intel-regular text-base leading-relaxed">
                            No product or component can be absolutely secure.
                        </p>
                        
                        <p className="font-intel-regular text-base leading-relaxed">
                            Results have been estimated or simulated.
                        </p>
                        
                        <p className="font-intel-regular text-base leading-relaxed">
                            Intel does not control or audit third-party data. You should consult other sources to evaluate accuracy.
                        </p>
                        
                        <p className="font-intel-regular text-base leading-relaxed">
                            Your costs and results may vary.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
