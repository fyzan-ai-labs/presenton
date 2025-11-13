import React from "react";
import * as z from "zod";
import { IconSchema } from "@/presentation-templates/defaultSchemes";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "solution-slide";
export const layoutName = "Teaching Solutions Slide";
export const layoutDescription =
  "TEACHING SOLUTIONS ONLY: Use this slide to present your pedagogical approach with 2-4 solution strategies. Main description should be 150-250 characters. Each solution: title (max 25 chars), description (max 70 chars). Example: ML teaching methodology.";

const solutionSlideSchema = z.object({
  companyName: z.string().min(2).max(50).default("Intel Education").meta({
    description: "Institution or program name",
  }),
  date: z.string().min(5).max(30).default("Academic Year 2024-25").meta({
    description: "Course term or academic period",
  }),
  title: z.string().min(3).max(30).default("Our ML Teaching Method").meta({
    description: "Title of your teaching solution or strategy",
  }),
  mainDescription: z
    .string()
    .min(100)
    .max(250)
    .default(
      "We make machine learning accessible through hands-on coding, visual explanations, and real-world projects. Our approach breaks down complex algorithms into digestible concepts, using interactive Jupyter notebooks and practical datasets to build confidence and competence.",
    )
    .meta({
      description: "Description of your teaching solution or educational approach",
    }),
  sections: z
    .array(
      z.object({
        title: z.string().min(3).max(25).meta({
          description: "Section title",
        }),
        description: z.string().min(10).max(70).meta({
          description: "Section description",
        }),
        icon: IconSchema.optional().meta({
          description: "Icon for the section",
        }),
      }),
    )
    .min(2)
    .max(3)
    .default([
      {
        title: "Hands-on Coding",
        description:
          "Build ML models from scratch using Python, scikit-learn, and real datasets.",
        icon: {
          __icon_query__: "code programming laptop",
          __icon_url__:
            "/static/icons/placeholder.svg",
        },
      },
      {
        title: "Visual Learning",
        description: "Understand algorithms through interactive visualizations and diagrams.",
        icon: {
          __icon_query__: "chart graph visualization",
          __icon_url__:
            "/static/icons/placeholder.svg",
        },
      },
      {
        title: "Real Projects",
        description: "Apply ML to solve actual problems in healthcare, finance, and more.",
        icon: {
          __icon_query__: "project application real-world",
          __icon_url__:
            "/static/icons/placeholder.svg",
        },
      },
      {
        title: "Peer Collaboration",
        description: "Learn together through group projects and code reviews.",
        icon: {
          __icon_query__: "people team collaboration",
          __icon_url__:
            "/static/icons/placeholder.svg",
        },
      },
    ])
    .meta({
      description:
        "List of solution sections with titles, descriptions, and optional icons",
    }),
});

export const Schema = solutionSlideSchema;

export type SolutionSlideData = z.infer<typeof solutionSlideSchema>;

interface SolutionSlideLayoutProps {
  data?: Partial<SolutionSlideData>;
}

const SolutionSlideLayout: React.FC<SolutionSlideLayoutProps> = ({
  data: slideData,
}) => {
  const sections = slideData?.sections || [];

  return (
    <>
      <IntelFonts />

      <div
        className="w-full rounded-sm max-w-[1280px] shadow-lg aspect-video bg-white relative z-20 mx-auto overflow-hidden"
      >
        {/* Red Border Frame - 48px only on right and bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
        <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>

        {/* Main Content */}
        <div className="flex justify-center items-center h-full pt-12 px-16 pb-16 pr-20 gap-4">
          {/* Title and Description */}
          <div className="w-full flex flex-col items-start mb-4">
            <h1 className="font-intel-light text-5xl font-bold text-[#C81326] mb-8 leading-tight text-left">
              {slideData?.title}
            </h1>
            <div className="w-24 h-1 bg-[#FF5662] mb-6"></div>
            <p className="font-intel-regular text-base text-gray-700 leading-relaxed mb-12 max-w-lg text-left">
              {slideData?.mainDescription}
            </p>
          </div>
          {/* Four Small Boxes in a Row */}
          <div className="grid grid-cols-2 gap-4 w-full">
            {sections.map((section, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center bg-gradient-to-br from-red-50 to-pink-50 rounded-lg shadow border-2 border-red-100 px-3 py-4"
              >
                <div className="mb-2">
                  {section?.icon?.__icon_url__ && (
                    <img
                      src={section.icon.__icon_url__}
                      alt={section.icon.__icon_query__}
                      className="w-12 h-12 mb-2"
                      style={{ filter: "hue-rotate(330deg) saturate(2)" }}
                    />
                  )}
                </div>
                <h3 className="font-intel-regular text-lg font-semibold text-[#C81326] mb-2">
                  {section.title}
                </h3>
                <div className="w-8 h-1 bg-[#FF5662] mb-2"></div>
                <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                  {section.description}
                </p>
              </div>
            ))}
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

export default SolutionSlideLayout;
