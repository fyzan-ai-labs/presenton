import React from "react";
import * as z from "zod";
import { ImageSchema, IconSchema } from "@/presentation-templates/defaultSchemes";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "problem-statement-slide";
export const layoutName = "Learning Challenges Slide";
export const layoutDescription =
  "LEARNING CHALLENGES ONLY: Use this slide to identify 2-3 specific educational barriers or problems students face. Title should be 3-4 words, description 150-200 characters, each challenge with title (max 25 chars) and description (max 100 chars). Example: ML learning barriers.";

const problemStatementSlideSchema = z.object({
  title: z.string().min(3).max(25).default("ML Learning Barriers").meta({
    description: "Title highlighting the learning challenge or educational gap",
  }),
  description: z
    .string()
    .min(50)
    .max(200)
    .default(
      "Many students struggle with machine learning due to its mathematical complexity, programming requirements, and abstract concepts. Understanding these barriers helps us create better learning experiences that make ML accessible to everyone, regardless of their background.",
    )
    .meta({
      description: "Description of the educational challenge or learning gap",
    }),
  problemCategories: z
    .array(
      z.object({
        title: z.string().min(3).max(25).meta({
          description: "Title of the problem category",
        }),
        description: z.string().min(20).max(100).meta({
          description: "Description of the problem category",
        }),
        icon: IconSchema.optional().meta({
          description: "Optional icon for the problem category",
        }),
      }),
    )
    .min(2)
    .max(3)
    .default([
      {
        title: "Math Intimidation",
        description:
          "Students overwhelmed by required math: linear algebra, calculus, statistics",
        icon: {
          __icon_url__:
            "/static/icons/placeholder.svg",
          __icon_query__: "calculator math formula",
        },
      },
      {
        title: "Coding Barriers",
        description:
          "Limited Python experience hinders ML implementation and data manipulation",
        icon: {
          __icon_url__:
            "/static/icons/placeholder.svg",
          __icon_query__: "code programming python",
        },
      },
      {
        title: "Abstract Concepts",
        description:
          "Hard to visualize how algorithms learn patterns without explicit programming",
        icon: {
          __icon_url__:
            "/static/icons/placeholder.svg",
          __icon_query__: "brain thinking abstract",
        },
      },
    ])
    .meta({
      description:
        "List of problem categories with titles, descriptions, and optional icons",
    }),
  companyName: z.string().min(2).max(50).default("Intel Education").meta({
    description: "Institution or program name",
  }),
  date: z.string().min(5).max(30).default("Academic Year 2024-25").meta({
    description: "Course term or academic period",
  }),
});

export const Schema = problemStatementSlideSchema;

export type ProblemStatementSlideData = z.infer<
  typeof problemStatementSlideSchema
>;

interface ProblemStatementSlideLayoutProps {
  data?: Partial<ProblemStatementSlideData>;
}

const ProblemStatementSlideLayout: React.FC<
  ProblemStatementSlideLayoutProps
> = ({ data: slideData }) => {
  const problemCategories = slideData?.problemCategories || [];

  return (
    <>
      <IntelFonts />

      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden"
      >
        {/* Red Border Frame - 48px only on right and bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
        <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>

        {/* Main content area */}
        <div className="flex h-full pt-12 px-16 pb-16 pr-20">
          {/* Left side - Main Problem */}
          <div className="flex-1 pr-16 flex flex-col justify-center">
            <div className="flex flex-col items-start justify-center h-full">
              <h1 className="font-intel-light text-5xl font-bold text-[#C81326] mb-8 leading-tight text-left">
                {slideData?.title}
              </h1>
              <div className="w-24 h-1 bg-[#FF5662] mb-6"></div>

              <p className="font-intel-regular text-base text-gray-700 leading-relaxed mb-12 max-w-lg text-left">
                {slideData?.description}
              </p>
            </div>
          </div>

          {/* Right side - Problem Categories with Icons */}
          <div className="flex-1 pl-16 flex flex-col justify-center">
            <div className="w-full max-w-xl mx-auto grid grid-cols-1 gap-8">
              {problemCategories.map((category, index) => (
                <div
                  key={index}
                  className="flex items-start gap-5 bg-gradient-to-br from-red-50 to-pink-50 rounded-lg p-5 border-2 border-red-100"
                >
                  <div className="flex-shrink-0">
                    {category.icon?.__icon_url__ && (
                      <img
                        src={category.icon?.__icon_url__}
                        alt={category.icon?.__icon_query__}
                        className="w-12 h-12"
                        style={{ filter: "hue-rotate(330deg) saturate(2)" }}
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="font-intel-regular text-lg font-semibold text-[#C81326] mb-2">
                      {category.title}
                    </h3>
                    <p className="font-intel-regular text-base text-gray-700 leading-relaxed mb-8 text-left">
                      {category.description}
                    </p>
                  </div>
                </div>
              ))}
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

export default ProblemStatementSlideLayout;
