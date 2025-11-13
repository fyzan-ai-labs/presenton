import React from "react";
import * as z from "zod";
import { ImageSchema } from "@/presentation-templates/defaultSchemes";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "market-size-pitchdeck-slide";
export const layoutName = "Market Size Pitch Deck Slide";
export const layoutDescription =
  "ENROLLMENT STATISTICS ONLY: Use this slide to display 2-3 key course metrics (enrollment numbers, completion rates, job placement). Each stat: label (max 25 chars), value (max 20 chars), description (max 100 chars). Include world map visual. Example: ML program statistics.";

const marketSizeSlideSchema = z.object({
  title: z.string().min(3).max(15).default("Course Reach").meta({
    description: "Main slide title",
  }),
  companyName: z.string().min(2).max(50).default("presenton").meta({
    description: "Company name displayed in header",
  }),
  date: z.string().min(5).max(50).default("June 13, 2038").meta({
    description: "Today Date displayed in header",
  }),
  mapImage: ImageSchema.default({
    __image_url__:
      "https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg", // You can quickly find a world map image via a Google search or use a free resource like Wikimedia Commons
    __image_prompt__: "World map with location pins or points",
  }),
  marketStats: z
    .array(
      z.object({
        label: z.string().min(3).max(25),
        value: z.string().min(2).max(20),
        description: z.string().min(10).max(100),
      }),
    )
    .min(1)
    .max(3)
    .default([
      {
        label: "Completion Rate",
        value: "87%",
        description: "Students completing course and earning certification",
      },
      {
        label: "Job Placement",
        value: "92%",
        description: "Graduates in ML positions within 6 months",
      },
      {
        label: "Serviceable Obtainable Market (SOM)",
        value: "167 Million",
        description:
          "The SOM is a smaller fraction of the SAM that is the target of a serviceable and realistically achievable market in the short to medium term.",
      },
    ])
    .meta({
      description:
        "Market statistics including TAM, SAM, and SOM with labels, values, and descriptions.",
    }),
  description: z
    .string()
    .default(
      "Market size is the total amount of all sales and customers that can be seen directly by stakeholders. This technique is usually calculated at the end of the year, the market size can be used by companies to determine the potential of their market and business in the future. This is very useful, especially for new companies that will offer services to those who are interested in our services.",
    )
    .meta({
      description: "Main description text for the slide",
    }),
});

export const Schema = marketSizeSlideSchema;
export type MarketSizeSlideData = z.infer<typeof marketSizeSlideSchema>;

interface MarketSizeSlideProps {
  data?: Partial<MarketSizeSlideData>;
}

const MarketSizeSlideLayout: React.FC<MarketSizeSlideProps> = ({
  data: slideData,
}) => {
  const stats = slideData?.marketStats || [];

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
        <div className="flex h-full pt-12 px-16 pb-16 pr-20">
          {/* Title and Map on the left */}
          <div className="flex flex-col items-center justify-center w-[48%] pr-8 h-full">
            <div className="flex flex-col items-left justify-center h-full w-full">
              {/* Move the title down to align with the top of the market stats */}
              <h1
                className="font-intel-light text-5xl font-bold text-[#C81326] mb-8 leading-tight text-left"
              >
                {slideData?.title || "Market Size"}
              </h1>
              <div className="w-24 h-1 bg-[#FF5662] mb-6"></div>
              <div className="w-full bg-gradient-to-br from-red-50 to-pink-50 border-2 border-red-100 rounded-md flex items-center justify-center">
                {slideData?.mapImage?.__image_url__ && (
                  <img
                    src={slideData?.mapImage?.__image_url__}
                    alt="Market World Map with Points"
                    className="w-full object-contain rounded-md"
                    style={{ maxHeight: 280 }}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Market Stats on the right */}
          <div className="flex flex-col items-start justify-center w-[52%] gap-8">
            <div className="absolute top-28 right-16 w-[40%] space-y-8">
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className="space-y-2">
                    <div className="bg-gradient-to-r from-red-600 to-pink-500 text-white font-intel-regular text-lg font-semibold px-3 py-1 inline-block rounded-sm">
                      <span>{stat.label}</span>
                    </div>
                    <div className="font-intel-regular text-lg font-bold text-[#C81326]">
                      {stat.value}
                    </div>
                  </div>
                  <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                    {stat.description}
                  </p>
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

export default MarketSizeSlideLayout;
