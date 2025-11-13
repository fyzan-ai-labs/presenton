import React from "react";
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "homework-assignment-slide";
export const layoutName = "Homework Assignment Slide";
export const layoutDescription =
  "HOMEWORK ASSIGNMENT ONLY: Use this slide to assign 3-6 take-home tasks with clear deadlines. Include assignment title (max 35 chars), due date, description (max 200 chars), individual tasks (max 120 chars each) with points, and submission method. Example: ML practice exercises.";

const homeworkAssignmentSchema = z.object({
  title: z.string().min(3).max(35).default("ML Practice Assignment").meta({
    description: "Main title of the assignment",
  }),
  dueDate: z.string().min(5).max(40).default("Friday, 11:59 PM").meta({
    description: "Due date and time for the assignment",
  }),
  description: z.string().min(20).max(200).default("Practice ML skills with hands-on exercises to reinforce class concepts").meta({
    description: "Brief description or purpose of the assignment",
  }),
  tasks: z
    .array(
      z.object({
        task: z.string().min(10).max(120).meta({
          description: "Task description",
        }),
        points: z.string().min(2).max(10).optional().meta({
          description: "Points or weight (e.g., '20 pts', '30%')",
        }),
      })
    )
    .min(3)
    .max(6)
    .default([
      {
        task: "Build linear regression model on housing data and calculate R² score",
        points: "30 pts",
      },
      {
        task: "Complete Kaggle Titanic tutorial and submit prediction",
        points: "25 pts",
      },
      {
        task: "Watch gradient descent video and summarize concepts",
        points: "15 pts",
      },
      {
        task: "Experiment with hyperparameters and document findings",
        points: "20 pts",
      },
      {
        task: "Read bias-variance article and prepare discussion points",
        points: "10 pts",
      },
    ])
    .meta({
      description: "List of homework tasks",
    }),
  submissionMethod: z.string().min(5).max(100).default("Upload Jupyter Notebook to GitHub and submit link via Canvas").meta({
    description: "How students should submit the assignment",
  }),
});

export const Schema = homeworkAssignmentSchema;
export type HomeworkAssignmentData = z.infer<typeof homeworkAssignmentSchema>;

interface HomeworkAssignmentSlideProps {
  data?: Partial<HomeworkAssignmentData>;
}

const HomeworkAssignmentSlide: React.FC<HomeworkAssignmentSlideProps> = ({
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
            <div className="flex items-center justify-between mb-4">
              <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                {slideData?.title || "Homework Assignment"}
              </h1>
              <div className="bg-gradient-to-r from-red-600 to-pink-500 text-white px-6 py-3 rounded-lg">
                <div className="text-xs uppercase tracking-wide mb-1">Due Date</div>
                <div className="text-lg font-bold">{slideData?.dueDate || "Next Monday, 9:00 AM"}</div>
              </div>
            </div>
            <div className="w-24 h-1 bg-[#FF5662] mb-4"></div>
            <p className="font-intel-regular text-base text-gray-600 leading-relaxed">
              {slideData?.description || "Complete the following tasks to reinforce today's learning and prepare for our next session."}
            </p>
          </div>

          {/* Tasks List */}
          <div className="flex-1 space-y-2.5 mb-4">
            {slideData?.tasks && slideData.tasks.length > 0 ? (
              slideData.tasks.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-3 border-2 border-red-100"
                >
                  {/* Task Number */}
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-red-600 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {index + 1}
                  </div>

                  {/* Task Description */}
                  <div className="flex-1">
                    <p className="font-intel-regular text-base text-gray-800 leading-relaxed">
                      {item.task}
                    </p>
                  </div>

                  {/* Points Badge */}
                  {item.points && (
                    <div className="flex-shrink-0 bg-white border-2 border-red-300 text-[#C81326] px-3 py-1 rounded-lg font-bold text-sm">
                      {item.points}
                    </div>
                  )}
                </div>
              ))
            ) : null}
          </div>

          {/* Submission Info */}
          <div className="bg-gradient-to-r from-red-600 to-pink-500 text-white rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="text-3xl">📤</div>
              <div>
                <div className="text-xs uppercase tracking-wide mb-1 opacity-90">Submission Method</div>
                <div className="text-base font-semibold">
                  {slideData?.submissionMethod || "Submit via online portal or bring to class"}
                </div>
              </div>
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

export default HomeworkAssignmentSlide;
