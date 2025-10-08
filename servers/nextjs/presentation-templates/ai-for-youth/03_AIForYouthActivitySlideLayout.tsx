import React from 'react';
import * as z from "zod";
import activityBg from './branding/activity-slide-bg.png';

export const layoutId = 'ai-for-youth-activity-slide';
export const layoutName = 'AI For Youth Activity Slide';
export const layoutDescription = 'Activity slide with background image and activity text';

export const Schema = z.object({
    activityTitle: z.string().min(3).max(100).default('Activity').meta({
        description: "Activity title text",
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
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden"
                style={{
                    fontFamily: 'Inter, sans-serif'
                }}
            >
                {/* Background Image */}
                <img 
                    src={typeof activityBg === 'string' ? activityBg : activityBg.src} 
                    alt="Activity Background" 
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Content Overlay */}
                <div className="absolute inset-0 flex items-center justify-end pr-32">
                    <div className="text-right">
                        <h1 className="text-7xl lg:text-8xl font-bold text-white leading-tight">
                            {data?.activityTitle || 'Activity'}
                        </h1>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SlideComponent;
