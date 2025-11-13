import React from "react";
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "assessment-rubric-slide";
export const layoutName = "Assessment Rubric Slide";
export const layoutDescription =
  "GRADING RUBRIC ONLY: Use this slide to show 3-4 assessment criteria with weights/points. Each criterion name should be 3-5 words, description under 120 characters. Total weights should sum to 100%. Example: ML project evaluation criteria.";

const assessmentRubricSchema = z.object({
  title: z.string().min(3).max(40).default("Assessment Rubric").meta({
    description: "Main title of the slide",
  }),
  subtitle: z.string().min(5).max(150).default("How your ML project will be evaluated").meta({
    description: "Subtitle or introduction text",
  }),
  criteria: z
    .array(
      z.object({
        criterion: z.string().min(3).max(30).meta({
          description: "Criterion name (e.g., 'Content Quality', 'Presentation')",
        }),
        weight: z.string().min(2).max(10).meta({
          description: "Weight or points (e.g., '30%', '25 pts')",
        }),
        description: z.string().min(10).max(120).meta({
          description: "Description of what is being evaluated",
        }),
      })
    )
    .min(3)
    .max(4)
    .default([
      {
        criterion: "Model Accuracy",
        weight: "40%",
        description: "High accuracy on test data with proper training techniques",
      },
      {
        criterion: "Code Quality",
        weight: "30%",
        description: "Well-structured, documented code following best practices",
      },
      {
        criterion: "Data Analysis",
        weight: "20%",
        description: "Thorough EDA and appropriate feature selection",
      },
      {
        criterion: "Documentation",
        weight: "10%",
        description: "Clear methodology and results documentation",
      },
    ])
    .meta({
      description: "List of assessment criteria with weights",
    }),
});

export const Schema = assessmentRubricSchema;
export type AssessmentRubricData = z.infer<typeof assessmentRubricSchema>;

interface AssessmentRubricSlideProps {
  data?: Partial<AssessmentRubricData>;
}

const AssessmentRubricSlide: React.FC<AssessmentRubricSlideProps> = ({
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
              {slideData?.title || "Assessment Rubric"}
            </h1>
            <div className="w-24 h-1 bg-[#FF5662] mt-4 mb-3"></div>
            <p className="font-intel-regular text-lg text-gray-600">
              {slideData?.subtitle || "Evaluation criteria and grading standards"}
            </p>
          </div>

          {/* Rubric Table */}
          <div className="flex-1 space-y-2.5">
            {slideData?.criteria && slideData.criteria.length > 0 ? (
              slideData.criteria.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-4 border-2 border-red-100"
                >
                  {/* Weight Badge */}
                  <div className="flex-shrink-0 w-20">
                    <div className="bg-gradient-to-r from-red-600 to-pink-500 text-white px-3 py-2 rounded-lg text-center">
                      <div className="text-2xl font-bold">{item.weight}</div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-intel-regular text-lg font-semibold text-[#C81326] mb-1">
                      {item.criterion}
                    </h3>
                    <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Number Badge */}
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

export default AssessmentRubricSlide;
