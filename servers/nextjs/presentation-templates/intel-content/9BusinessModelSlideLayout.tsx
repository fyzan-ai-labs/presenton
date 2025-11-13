import React from "react";
import * as z from "zod";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "business-model-slide";
export const layoutName = "Business Model Slide";
export const layoutDescription =
  "LEARNING PROGRESSION ONLY: Use this slide to show curriculum progression with 2-5 stages using bar chart. Description 150-250 characters. Each stage: label (max 20 chars), percentage value (0-100). Chart displays in red colors. Example: ML course learning pathway stages.";

const businessModelSchema = z.object({
  companyName: z.string().min(2).max(50).default("Intel ML Academy").meta({
    description: "Company name displayed in header",
  }),
  date: z.string().min(5).max(50).default("June 13, 2038").meta({
    description: "Today Date displayed in header",
  }),
  title: z.string().min(3).max(20).default("Learning Pathway"),
  description: z
    .string()
    .default(
      "Students progress through ML curriculum in structured phases. Each phase builds on previous knowledge with hands-on projects ensuring mastery before advancement. This scaffolded approach ensures deep understanding.",
    )
    .meta({
      description:
        "Description of the business model, monetization strategy, and customer acquisition costs.",
    }),
  cacChart: z
    .array(
      z.object({
        label: z.string().min(3).max(20),
        percentage: z.number().min(0).max(100),
      }),
    )
    .min(2)
    .max(5)
    .default([
      { label: "Foundations", percentage: 100 },
      { label: "Algorithms", percentage: 85 },
      { label: "Deep Learning", percentage: 70 },
      { label: "Specialization", percentage: 60 },
      { label: "Capstone Project", percentage: 45 },
    ])
    .meta({
      description:
        "Array of objects representing Customer Acquisition Cost (CAC) metrics for different business segments or channels. Each object should include a 'label' (the name of the segment or channel) and a 'percentage' (the CAC as a percentage value, from 0 to 100). This data is visualized in the bar chart to illustrate the distribution of CAC across various categories.",
    }),
});

export const Schema = businessModelSchema;
export type BusinessModelData = z.infer<typeof businessModelSchema>;

interface Props {
  data?: Partial<BusinessModelData>;
}

const BusinessModelSlide: React.FC<Props> = ({ data }) => {
  const hasChart =
    data?.cacChart && Array.isArray(data.cacChart) && data.cacChart.length > 0;
  const cacChartData = hasChart ? data.cacChart : [];

  return (
    <>
      <IntelFonts />
      <div
        className="w-full max-w-[1280px] max-h-[720px] aspect-video bg-white mx-auto rounded shadow-lg overflow-hidden relative z-20"
      >
        {/* Red Border Frame - 48px only on right and bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
        <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>

        {/* Main Content */}
        <div className="pt-12 px-16 pb-16 pr-20 flex h-full gap-8">
          {/* Left Column - Chart with Title Below */}
          <div className="flex-1 pr-12 flex flex-col justify-center">
            <h1 className="font-intel-light text-5xl font-bold text-[#C81326] mb-4 leading-tight text-left">
              {data?.title}
            </h1>
            <div className="w-24 h-1 bg-[#FF5662] mb-6"></div>
            {hasChart && (
              <div className="bg-white rounded-lg shadow p-4 mb-8">
                <div className="w-full h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={cacChartData}
                      margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
                      barCategoryGap="30%"
                    >
                      <CartesianGrid stroke="#fecaca" />
                      <XAxis
                        dataKey="label"
                        tick={{ fill: "#C81326", fontWeight: 600 }}
                      />
                      <YAxis
                        tick={{ fill: "#C81326", fontWeight: 600 }}
                        domain={[0, 100]}
                        ticks={[0, 20, 40, 60, 80, 100]}
                        width={40}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#C81326",
                          border: "none",
                          color: "#fff",
                        }}
                        labelStyle={{ color: "#fff" }}
                        itemStyle={{ color: "#fff" }}
                      />
                      <Legend
                        wrapperStyle={{ color: "#C81326", fontWeight: 600 }}
                        iconType="circle"
                      />
                      <Bar
                        dataKey="percentage"
                        fill="#FF5662"
                        name="CAC %"
                        maxBarSize={48}
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Description and Optional Image */}
          <div className="flex flex-col items-start justify-center w-[52%] gap-8">
            <p className="font-intel-regular text-base text-gray-700 leading-relaxed font-normal mb-6 max-w-xl text-left">
              {data?.description}
            </p>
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

export default BusinessModelSlide;
