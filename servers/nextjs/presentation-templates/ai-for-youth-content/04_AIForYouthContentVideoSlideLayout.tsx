import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';

export const layoutId = 'ai-for-youth-content-video-slide';
export const layoutName = 'AI For Youth Content Video Slide';
export const layoutDescription = 'Multimedia content slide with video integration. Split layout: left side shows video summary bullet points, right side displays video thumbnail with title and citation. White background with red accent borders. Best for: Video references, multimedia content, educational videos, external resources, visual learning materials, YouTube content.';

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
    videoThumbnail: z.string().optional().meta({
        description: "URL or path to video thumbnail image",
    }),
    videoCitation: z.string().min(10).max(300).default("Video Reference/citations in APA format- should be in single line").meta({
        description: "Video citation in APA format",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video relative z-20 mx-auto overflow-hidden font-intel-text bg-white"
            >
                {/* Red Border Frame - 48px only on right and bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
                <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>

                {/* Main content area */}
                <div className="px-12 py-16 pr-24 pb-20 h-full flex flex-col">
                    {/* Section Title */}
                    <div className="mb-6">
                        <h1 className="text-4xl font-light text-gray-800 font-intel-text leading-tight">
                            {data?.sectionTitle || "Enter Title of Current Major Section"}
                        </h1>
                    </div>

                    {/* Video Introduction Text */}
                    <div className="mb-8">
                        <p className="text-xl text-red-600 font-intel-text">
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
                                        <p className="text-lg text-gray-800 font-intel-text leading-relaxed">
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
                                <div className="w-full h-64 bg-gray-200 rounded-lg border-4 border-red-200 flex items-center justify-center">
                                    {data?.videoThumbnail ? (
                                        <img 
                                            src={data.videoThumbnail} 
                                            alt="Video thumbnail"
                                            className="w-full h-full object-cover rounded"
                                        />
                                    ) : (
                                        <div className="text-center p-6">
                                            <div className="w-16 h-16 bg-red-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <div className="w-0 h-0 border-l-[12px] border-l-red-600 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1"></div>
                                            </div>
                                            <p className="text-gray-500 text-sm">Video Thumbnail</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Video Title */}
                            <div className="mb-4">
                                <p className="text-lg text-red-600 font-intel-text font-medium">
                                    {data?.videoTitle || "YouTube Video title – YouTube Channel Name/Author"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Video Citation - Bottom */}
                    <div className="mt-4">
                        <p className="text-sm text-gray-600 font-intel-text text-center">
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
