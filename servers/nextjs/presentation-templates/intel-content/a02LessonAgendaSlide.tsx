import React from "react";
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "lesson-agenda-slide";
export const layoutName = "Lesson Agenda Slide";
export const layoutDescription =
  "LESSON SCHEDULE ONLY: Use this slide to show the session timeline with 3-6 time-based activities. Each item MUST include time duration and brief description (max 150 characters). Use for class agendas, workshop schedules. Example: ML lesson timeline.";

const lessonAgendaSchema = z.object({
  title: z.string().min(3).max(40).default("Today's Agenda").meta({
    description: "Main title of the slide",
  }),
  subtitle: z.string().min(5).max(150).default("Here's what we'll cover in today's machine learning session").meta({
    description: "Subtitle or introduction text",
  }),
  agendaItems: z
    .array(
      z.object({
        time: z.string().min(3).max(20).meta({
          description: "Time duration or time slot (e.g., '10 mins', '9:00-9:30')",
        }),
        activity: z.string().min(5).max(50).meta({
          description: "Activity or topic name",
        }),
        description: z.string().min(10).max(100).meta({
          description: "Brief description of the activity",
        }),
      })
    )
    .min(3)
    .max(6)
    .default([
      {
        time: "10 mins",
        activity: "Introduction to ML",
        description: "What is machine learning and why it matters",
      },
      {
        time: "20 mins",
        activity: "Types of ML Algorithms",
        description: "Supervised, unsupervised, and reinforcement learning explained",
      },
      {
        time: "15 mins",
        activity: "Hands-on Coding",
        description: "Build your first ML model with Python and scikit-learn",
      },
      {
        time: "10 mins",
        activity: "Real-world Applications",
        description: "Explore ML use cases in healthcare, finance, and technology",
      },
      {
        time: "5 mins",
        activity: "Q&A and Next Steps",
        description: "Questions, recap, and preview of next module",
      },
    ])
    .meta({
      description: "List of agenda items with time allocations",
    }),
});

export const Schema = lessonAgendaSchema;
export type LessonAgendaData = z.infer<typeof lessonAgendaSchema>;

interface LessonAgendaSlideProps {
  data?: Partial<LessonAgendaData>;
}

const LessonAgendaSlide: React.FC<LessonAgendaSlideProps> = ({
  data: slideData,
}) => {
  return (
    <>
      <IntelFonts />

      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden"
      >
        {/* Red Border Frame - 48px only on right and bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
        <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>

        {/* Main Content */}
        <div className="h-full flex flex-col pt-12 px-12 pb-16 lg:pt-14 lg:px-14 lg:pb-16 pr-16 lg:pr-20">
          {/* Header */}
          <div className="mb-6">
            <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
              {slideData?.title || "Today's Agenda"}
            </h1>
            <div className="w-24 h-1 bg-[#FF5662] mt-4 mb-3"></div>
            <p className="font-intel-regular text-lg text-gray-600">
              {slideData?.subtitle || "Let's explore what we'll cover in today's session"}
            </p>
          </div>

          {/* Agenda Timeline */}
          <div className="flex-1 space-y-4">
            {slideData?.agendaItems && slideData.agendaItems.length > 0 ? (
              slideData.agendaItems.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-6 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-5 border-2 border-red-100"
                >
                  {/* Time Badge */}
                  <div className="flex-shrink-0">
                    <div className="bg-gradient-to-r from-red-600 to-pink-500 text-white px-4 py-2 rounded-lg text-sm font-bold min-w-[80px] text-center">
                      {item.time}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-intel-regular text-lg font-semibold text-[#C81326] mb-2">
                      {item.activity}
                    </h3>
                    <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Step Number */}
                  <div className="flex-shrink-0 w-10 h-10 bg-white border-2 border-red-300 rounded-full flex items-center justify-center text-[#C81326] font-bold">
                    {index + 1}
                  </div>
                </div>
              ))
            ) : null}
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

export default LessonAgendaSlide;
