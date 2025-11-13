import React from "react";
import * as z from "zod";
import { IconSchema } from "@/presentation-templates/defaultSchemes";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "learning-objectives-slide";
export const layoutName = "Learning Objectives Slide";
export const layoutDescription =
  "LEARNING OBJECTIVES ONLY: Use this slide to list 3-6 specific, measurable learning outcomes. Each objective should start with an action verb (define, explain, build, apply). Keep each objective under 200 characters. Example: ML course learning goals.";

const learningObjectivesSchema = z.object({
  title: z.string().min(3).max(40).default("Learning Objectives").meta({
    description: "Main title of the slide",
  }),
  subtitle: z.string().min(10).max(150).default("By the end of this module, you will be able to:").meta({
    description: "Subtitle or introduction text",
  }),
  objectives: z
    .array(
      z.object({
        objective: z.string().min(10).max(200).meta({
          description: "Learning objective statement",
        }),
        icon: IconSchema.optional().meta({
          description: "Optional icon for the objective",
        }),
      })
    )
    .min(3)
    .max(6)
    .default([
      {
        objective: "Define machine learning and explain how it differs from traditional programming",
        icon: {
          __icon_url__: "/static/icons/placeholder.svg",
          __icon_query__: "brain ai artificial intelligence",
        },
      },
      {
        objective: "Identify real-world ML applications in healthcare, finance, and technology sectors",
        icon: {
          __icon_url__: "/static/icons/placeholder.svg",
          __icon_query__: "globe world applications",
        },
      },
      {
        objective: "Explain the ML workflow from data collection to model deployment",
        icon: {
          __icon_url__: "/static/icons/placeholder.svg",
          __icon_query__: "workflow process steps",
        },
      },
      {
        objective: "Build a classification model using Python and scikit-learn",
        icon: {
          __icon_url__: "/static/icons/placeholder.svg",
          __icon_query__: "code programming python",
        },
      },
    ])
    .meta({
      description: "List of learning objectives for the lesson",
    }),
});

export const Schema = learningObjectivesSchema;
export type LearningObjectivesData = z.infer<typeof learningObjectivesSchema>;

interface LearningObjectivesSlideProps {
  data?: Partial<LearningObjectivesData>;
}

const LearningObjectivesSlide: React.FC<LearningObjectivesSlideProps> = ({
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
              {slideData?.title || "Learning Objectives"}
            </h1>
            <div className="w-24 h-1 bg-[#FF5662] mt-4 mb-3"></div>
            <p className="font-intel-regular text-lg text-gray-600">
              {slideData?.subtitle || "By the end of this lesson, students will be able to:"}
            </p>
          </div>

          {/* Objectives Grid */}
          <div className="flex-1 grid grid-cols-2 gap-3">
            {slideData?.objectives && slideData.objectives.length > 0 ? (
              slideData.objectives.map((obj, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2 bg-gradient-to-br from-red-50 to-pink-50 rounded-lg p-2 border-2 border-red-100"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-600 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-intel-regular text-base text-gray-800 leading-relaxed">
                      {obj.objective}
                    </p>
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

export default LearningObjectivesSlide;
