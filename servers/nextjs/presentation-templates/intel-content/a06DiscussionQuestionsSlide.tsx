import React from "react";
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "discussion-questions-slide";
export const layoutName = "Discussion Questions Slide";
export const layoutDescription =
  "DISCUSSION PROMPTS ONLY: Use this slide to present 3 thought-provoking questions for class discussion. Each question should be 10-150 characters, open-ended, and encourage critical thinking. Include question type (Ethics, Analysis, Application). Example: ML ethics discussion.";

const discussionQuestionsSchema = z.object({
  title: z.string().min(3).max(40).default("Discussion Questions").meta({
    description: "Main title of the slide",
  }),
  subtitle: z.string().min(5).max(150).default("Let's explore these questions together").meta({
    description: "Subtitle or introduction text",
  }),
  questions: z
    .array(
      z.object({
        question: z.string().min(10).max(150).meta({
          description: "Discussion question or prompt",
        }),
        type: z.string().min(3).max(30).optional().meta({
          description: "Question type (e.g., 'Analysis', 'Reflection', 'Application')",
        }),
      })
    )
    .min(3)
    .max(3)
    .default([
      {
        question: "What ethical issues arise when ML systems make healthcare decisions?",
        type: "Ethics",
      },
      {
        question: "How can we ensure ML models are fair and unbiased?",
        type: "Critical Thinking",
      },
      {
        question: "How might ML transform your career in the next decade?",
        type: "Application",
      },
    ])
    .meta({
      description: "List of discussion questions",
    }),
});

export const Schema = discussionQuestionsSchema;
export type DiscussionQuestionsData = z.infer<typeof discussionQuestionsSchema>;

interface DiscussionQuestionsSlideProps {
  data?: Partial<DiscussionQuestionsData>;
}

const DiscussionQuestionsSlide: React.FC<DiscussionQuestionsSlideProps> = ({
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
              {slideData?.title || "Discussion Questions"}
            </h1>
            <div className="w-24 h-1 bg-[#FF5662] mt-4 mb-3"></div>
            <p className="font-intel-regular text-lg text-gray-600">
              {slideData?.subtitle || "Think critically and share your perspectives"}
            </p>
          </div>

          {/* Questions List */}
          <div className="flex-1 space-y-5">
            {slideData?.questions && slideData.questions.length > 0 ? (
              slideData.questions.map((item, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6 border-2 border-red-100"
                >
                  <div className="flex items-start gap-4">
                    {/* Question Number */}
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-600 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {index + 1}
                    </div>

                    {/* Question Content */}
                    <div className="flex-1">
                      {item.type && (
                        <div className="inline-block bg-white border-2 border-red-200 text-[#C81326] text-xs font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wide">
                          {item.type}
                        </div>
                      )}
                      <p className="font-intel-regular text-base text-gray-800 leading-relaxed">
                        {item.question}
                      </p>
                    </div>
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

export default DiscussionQuestionsSlide;
