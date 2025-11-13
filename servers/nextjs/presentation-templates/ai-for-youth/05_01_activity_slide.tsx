import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';
import activityBg from './branding/plain-bg.png';

export const layoutId = 'ai-for-youth-activity-slide';
export const layoutName = 'AI For Youth Activity Slide';
export const layoutDescription = 'A slide with activity theme background, activity title, activity instructions, activity details, and interactive elements. This slide comes after a section completes to engage learners with hands-on exercises. Use for: Interactive activities, exercises, practice tasks, hands-on learning, student engagement, post-section activities.';

export const Schema = z.object({
    activityTitle: z.string().min(3).max(100).default('Hands-On: Build Your First CNN').meta({
        description: "Activity title text",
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
                {/* Background Image */}
                <img 
                    src={typeof activityBg === 'string' ? activityBg : activityBg.src} 
                    alt="Activity Background" 
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Content Overlay */}
                <div className="absolute inset-0 flex items-center justify-start" style={{ paddingLeft: '100px' }}>
                    <div className="text-right">
                        <h1 className="font-intel-light text-5xl font-bold text-white leading-tight">
                            {data?.activityTitle || 'Hands-On: Build Your First CNN'}
                        </h1>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
