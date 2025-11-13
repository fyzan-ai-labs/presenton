import React from "react";
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "resources-references-slide";
export const layoutName = "Resources & References Slide";
export const layoutDescription =
  "LEARNING RESOURCES ONLY: Use this slide to share 2-4 categories of additional resources (Books, Courses, Videos, Tools). Each category should have 1-4 items, with each item under 100 characters. Provide specific, actionable resources. Example: ML study materials.";

const resourcesReferencesSchema = z.object({
  title: z.string().min(3).max(40).default("Resources & References").meta({
    description: "Main title of the slide",
  }),
  subtitle: z.string().min(5).max(150).default("Continue your machine learning journey with these resources").meta({
    description: "Subtitle or introduction text",
  }),
  resources: z
    .array(
      z.object({
        category: z.string().min(3).max(30).meta({
          description: "Resource category (e.g., 'Books', 'Websites', 'Videos')",
        }),
        items: z.array(z.string().min(5).max(100)).min(1).max(4).meta({
          description: "List of resources in this category",
        }),
      })
    )
    .min(2)
    .max(4)
    .default([
      {
        category: "📚 Books",
        items: [
          "Hands-On Machine Learning by Aurélien Géron",
          "Pattern Recognition and Machine Learning by Bishop",
          "The Hundred-Page Machine Learning Book by Burkov",
        ],
      },
      {
        category: "🌐 Online Courses",
        items: [
          "Coursera: Machine Learning by Andrew Ng",
          "Fast.ai: Practical Deep Learning for Coders",
          "Kaggle Learn: Intro to Machine Learning",
        ],
      },
      {
        category: "🎥 Video Tutorials",
        items: [
          "3Blue1Brown: Neural Networks series",
          "StatQuest: Machine Learning concepts",
          "Sentdex: Python ML tutorials",
        ],
      },
      {
        category: "🔧 Tools & Libraries",
        items: [
          "scikit-learn: ML library for Python",
          "TensorFlow & Keras: Deep learning frameworks",
          "Jupyter Notebook: Interactive coding environment",
        ],
      },
    ])
    .meta({
      description: "Categorized list of resources",
    }),
});

export const Schema = resourcesReferencesSchema;
export type ResourcesReferencesData = z.infer<typeof resourcesReferencesSchema>;

interface ResourcesReferencesSlideProps {
  data?: Partial<ResourcesReferencesData>;
}

const ResourcesReferencesSlide: React.FC<ResourcesReferencesSlideProps> = ({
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
              {slideData?.title || "Resources & References"}
            </h1>
            <div className="w-24 h-1 bg-[#FF5662] mt-4 mb-3"></div>
            <p className="font-intel-regular text-lg text-gray-600">
              {slideData?.subtitle || "Explore these materials to deepen your understanding"}
            </p>
          </div>

          {/* Resources Grid */}
          <div className="flex-1 grid grid-cols-2 gap-3">
            {slideData?.resources && slideData.resources.length > 0 ? (
              slideData.resources.map((resource, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-red-50 to-pink-50 rounded-lg px-4 py-3 border-2 border-red-100 flex flex-col"
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-2 mb-4">
                    <h3 className="font-intel-regular text-lg font-semibold text-[#C81326]">
                      {resource.category}
                    </h3>
                  </div>

                  {/* Resource Items */}
                  <ul className="space-y-2 flex-1">
                    {resource.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-2">
                        <span className="text-[#FF5662] font-bold mt-1">•</span>
                        <span className="font-intel-regular text-base text-gray-700 leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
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

export default ResourcesReferencesSlide;
