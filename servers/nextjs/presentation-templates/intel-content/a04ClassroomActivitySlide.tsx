import React from "react";
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "classroom-activity-slide";
export const layoutName = "Classroom Activity Slide";
export const layoutDescription =
  "HANDS-ON ACTIVITY ONLY: Use this slide to present a practical exercise with clear instructions. Include activity type, duration (5-60 mins), objective (max 150 chars), 3-6 step-by-step instructions (max 120 chars each), and required materials. Example: ML coding exercise.";

const classroomActivitySchema = z.object({
  title: z.string().min(3).max(35).default("Build Your First ML Model").meta({
    description: "Main title of the activity",
  }),
  activityType: z.string().min(3).max(40).default("Hands-on Coding").meta({
    description: "Type of activity (e.g., 'Group Exercise', 'Individual Task', 'Pair Work')",
  }),
  duration: z.string().min(3).max(20).default("30 minutes").meta({
    description: "Expected duration of the activity",
  }),
  objective: z.string().min(10).max(150).default("Build a classification model using Python and scikit-learn").meta({
    description: "Main objective or goal of the activity",
  }),
  instructions: z
    .array(z.string().min(5).max(120))
    .min(3)
    .max(6)
    .default([
      "Open Jupyter Notebook and import pandas, sklearn",
      "Load iris.csv dataset and explore structure",
      "Split data into training and testing sets (80/20 split)",
      "Train decision tree classifier",
      "Evaluate model accuracy and discuss results",
    ])
    .meta({
      description: "Step-by-step instructions for the activity",
    }),
  materials: z.string().min(5).max(150).default("Laptop with Python installed, Jupyter Notebook, iris dataset, scikit-learn library").meta({
    description: "Materials or resources needed",
  }),
});

export const Schema = classroomActivitySchema;
export type ClassroomActivityData = z.infer<typeof classroomActivitySchema>;

interface ClassroomActivitySlideProps {
  data?: Partial<ClassroomActivityData>;
}

const ClassroomActivitySlide: React.FC<ClassroomActivitySlideProps> = ({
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
        <div className="h-full flex pt-12 px-12 pb-16 lg:pt-14 lg:px-14 lg:pb-16 pr-16 lg:pr-20 gap-8">
          {/* Left Column - Title and Details */}
          <div className="w-2/5 flex flex-col">
            <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight mb-4">
              {slideData?.title || "Classroom Activity"}
            </h1>
            <div className="w-24 h-1 bg-[#FF5662] mb-6"></div>

            {/* Activity Details */}
            <div className="space-y-4 mb-6">
              <div className="bg-gradient-to-r from-red-600 to-pink-500 text-white px-4 py-3 rounded-lg">
                <div className="text-xs uppercase tracking-wide mb-1">Activity Type</div>
                <div className="text-lg font-bold">{slideData?.activityType || "Group Exercise"}</div>
              </div>

              <div className="bg-gradient-to-r from-red-600 to-pink-500 text-white px-4 py-3 rounded-lg">
                <div className="text-xs uppercase tracking-wide mb-1">Duration</div>
                <div className="text-lg font-bold">{slideData?.duration || "15 minutes"}</div>
              </div>
            </div>

            {/* Objective */}
            <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-5 border-2 border-red-100 mb-4">
              <h3 className="font-intel-regular text-lg font-semibold text-[#C81326] mb-2">Objective</h3>
              <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                {slideData?.objective || "Apply learned concepts through practical problem-solving"}
              </p>
            </div>

            {/* Materials */}
            <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-5 border-2 border-red-100">
              <h3 className="font-intel-regular text-lg font-semibold text-[#C81326] mb-2">Materials Needed</h3>
              <p className="font-intel-regular text-base text-gray-700">
                {slideData?.materials || "Whiteboard, markers, handouts, laptops"}
              </p>
            </div>
          </div>

          {/* Right Column - Instructions */}
          <div className="flex-1 flex flex-col">
            <h2 className="font-intel-regular text-lg font-semibold text-[#C81326] mb-6">Instructions</h2>
            
            <div className="space-y-3 flex-1">
              {slideData?.instructions && slideData.instructions.length > 0 ? (
                slideData.instructions.map((instruction, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-4 border-2 border-red-100"
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-red-600 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {index + 1}
                    </div>
                    <p className="font-intel-regular text-base text-gray-800 leading-relaxed pt-1">
                      {instruction}
                    </p>
                  </div>
                ))
              ) : null}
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

export default ClassroomActivitySlide;
