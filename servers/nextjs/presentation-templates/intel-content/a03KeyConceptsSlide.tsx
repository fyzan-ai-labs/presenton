import React from "react";
import * as z from "zod";
import { IconSchema } from "@/presentation-templates/defaultSchemes";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "key-concepts-slide";
export const layoutName = "Key Concepts Slide";
export const layoutDescription =
  "TERMINOLOGY DEFINITIONS ONLY: Use this slide to define 3-4 key terms or concepts. Each term name should be 2-4 words, with definitions under 150 characters. Focus on essential vocabulary students must know. Example: ML technical terms.";

const keyConceptsSchema = z.object({
  title: z.string().min(3).max(40).default("Key Concepts").meta({
    description: "Main title of the slide",
  }),
  subtitle: z.string().min(5).max(150).default("Master these fundamental ML terms").meta({
    description: "Subtitle or introduction text",
  }),
  concepts: z
    .array(
      z.object({
        term: z.string().min(2).max(30).meta({
          description: "Key term or concept name",
        }),
        definition: z.string().min(10).max(150).meta({
          description: "Definition or explanation of the concept",
        }),
        icon: IconSchema.optional().meta({
          description: "Optional icon for the concept",
        }),
      })
    )
    .min(3)
    .max(4)
    .default([
      {
        term: "Supervised Learning",
        definition: "ML approach where algorithms learn from labeled examples to predict outcomes on new data",
        icon: {
          __icon_url__: "/static/icons/placeholder.svg",
          __icon_query__: "teacher supervision learning",
        },
      },
      {
        term: "Training Data",
        definition: "Dataset with labeled examples used to teach ML models patterns and relationships",
        icon: {
          __icon_url__: "/static/icons/placeholder.svg",
          __icon_query__: "database data training",
        },
      },
      {
        term: "Model",
        definition: "Mathematical representation that learns patterns from data to make predictions",
        icon: {
          __icon_url__: "/static/icons/placeholder.svg",
          __icon_query__: "brain neural network model",
        },
      },
      {
        term: "Feature",
        definition: "Individual measurable property used as input for ML algorithms",
        icon: {
          __icon_url__: "/static/icons/placeholder.svg",
          __icon_query__: "chart data feature",
        },
      },
    ])
    .meta({
      description: "List of key concepts with definitions",
    }),
});

export const Schema = keyConceptsSchema;
export type KeyConceptsData = z.infer<typeof keyConceptsSchema>;

interface KeyConceptsSlideProps {
  data?: Partial<KeyConceptsData>;
}

const KeyConceptsSlide: React.FC<KeyConceptsSlideProps> = ({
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
          <div className="mb-10">
            <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
              {slideData?.title || "Key Concepts"}
            </h1>
            <div className="w-24 h-1 bg-[#FF5662] mt-4 mb-3"></div>
            <p className="font-intel-regular text-lg text-gray-600">
              {slideData?.subtitle || "Essential terms and definitions you need to know"}
            </p>
          </div>

          {/* Concepts Grid */}
          <div className="flex-1 grid grid-cols-2 gap-3">
            {slideData?.concepts && slideData.concepts.length > 0 ? (
              slideData.concepts.map((concept, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-red-50 to-pink-50 rounded-lg p-3 border-2 border-red-100 flex flex-col"
                >
                  {/* Icon and Term */}
                  <div className="flex items-center gap-3 mb-3">
                    {concept.icon?.__icon_url__ && (
                      <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <img
                          src={concept.icon.__icon_url__}
                          alt={concept.icon.__icon_query__}
                          className="w-6 h-6"
                          style={{ filter: "brightness(0) invert(1)" }}
                        />
                      </div>
                    )}
                    <h3 className="font-intel-regular text-lg font-semibold text-[#C81326]">
                      {concept.term}
                    </h3>
                  </div>

                  {/* Definition */}
                  <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                    {concept.definition}
                  </p>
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

export default KeyConceptsSlide;
