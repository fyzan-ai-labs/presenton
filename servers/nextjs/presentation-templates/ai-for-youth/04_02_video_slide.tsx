import React from 'react';
import * as z from "zod";
import { ImageSchema } from '@/presentation-templates/defaultSchemes';
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-content-video-slide';
export const layoutName = 'AI For Youth Content Video Slide';
export const layoutDescription = 'A slide with transition theme background, section heading, subsection heading, video thumbnail with play button, video title, and video summary text. This is a section content slide for embedding reference videos. Use for: Video content, multimedia references, YouTube videos, visual learning materials, demonstrations.';

export const Schema = z.object({
    sectionTitle: z.string().min(5).max(100).default("Enter Title of Current Major Section").meta({
        description: "Title of the current major section",
    }),
    videoIntroText: z.string().min(10).max(200).default("Let's watch a quick video to understand the topic..").meta({
        description: "Introduction text for the video content",
    }),
    videoSummaryPoints: z.array(z.string().min(5).max(150)).min(1).max(5).default([
        "Video Summary 1",
        "Video Summary 2", 
        "Video Summary 3"
    ]).meta({
        description: "List of video summary points",
    }),
    videoTitle: z.string().min(5).max(200).default("YouTube Video title – YouTube Channel Name/Author").meta({
        description: "Video title and channel information",
    }),
    videoThumbnail: ImageSchema.meta({
        description: "Video thumbnail image",
    }),
    videoCitation: z.string().min(10).max(300).default("Video Reference/citations in APA format- should be in single line").meta({
        description: "Video citation in APA format",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <IntelFonts />
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden bg-white"
            >
                {/* Red Border Frame - 48px only on right and bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
                <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>

                {/* Main content area */}
                <div className="px-12 py-16 pr-24 pb-20 h-full flex flex-col">
                    {/* Section Title */}
                    <div className="mb-6">
                        <h1 className="font-intel-light text-5xl font-bold text-gray-800 leading-tight">
                            {data?.sectionTitle || "Enter Title of Current Major Section"}
                        </h1>
                    </div>

                    {/* Video Introduction Text */}
                    <div className="mb-8">
                        <p className="font-intel-regular text-lg text-red-600">
                            {data?.videoIntroText || "Let's watch a quick video to understand the topic.."}
                        </p>
                    </div>

                    {/* Content Layout: Left side summary, Right side video */}
                    <div className="flex-1 flex gap-12">
                        {/* Left side - Video Summary Points */}
                        <div className="w-1/2">
                            <div className="space-y-4">
                                {data?.videoSummaryPoints && data.videoSummaryPoints.map((point, index) => (
                                    <div key={index} className="flex items-start">
                                        <div className="w-2 h-2 bg-gray-800 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                                        <p className="font-intel-regular text-base text-gray-800 leading-relaxed">
                                            {point}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right side - Video Thumbnail and Info */}
                        <div className="w-1/2 flex flex-col">
                            {/* Video Thumbnail */}
                            <div className="flex-1 mb-4">
                                <div className="w-full h-64 bg-gray-200 rounded-lg border-4 border-red-200 relative overflow-hidden">
                                    {data?.videoThumbnail?.__image_url__ ? (
                                        <>
                                            <img 
                                                src={data.videoThumbnail.__image_url__} 
                                                alt="Video thumbnail"
                                                className="w-full h-full object-cover"
                                            />
                                            {/* Play button overlay */}
                                            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                                                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center shadow-2xl hover:bg-red-700 transition-colors cursor-pointer">
                                                    <div className="w-0 h-0 border-l-[20px] border-l-white border-t-[14px] border-t-transparent border-b-[14px] border-b-transparent ml-2"></div>
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <div className="text-center p-6">
                                                <div className="w-16 h-16 bg-red-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                                    <div className="w-0 h-0 border-l-[12px] border-l-red-600 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1"></div>
                                                </div>
                                                <p className="text-gray-500 text-sm">Video Thumbnail</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Video Title */}
                            <div className="mb-4">
                                <p className="font-intel-regular text-lg text-red-600 font-semibold">
                                    {data?.videoTitle || "YouTube Video title – YouTube Channel Name/Author"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Video Citation - Bottom */}
                    <div className="mt-4">
                        <p className="font-intel-regular text-base text-gray-600 text-center">
                            {data?.videoCitation || "Video Reference/citations in APA format- should be in single line"}
                        </p>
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
