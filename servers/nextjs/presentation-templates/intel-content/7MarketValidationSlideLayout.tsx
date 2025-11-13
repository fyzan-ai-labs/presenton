import React from "react";
import * as z from "zod";
import { Card } from "@/components/ui/card";
import { Table, TableHeader, TableBody } from "@/components/ui/table";
import { ChartContainer } from "@/components/ui/chart";
import { ImageSchema } from "@/presentation-templates/defaultSchemes";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "market-validation-slide";
export const layoutName = "Market Validation Slide";
export const layoutDescription =
  "PERFORMANCE COMPARISON ONLY: Use this slide to compare 2-5 data points (student scores, completion rates, etc.) with bar chart visualization. Main description 150-300 characters. Each comparison: label (max 40 chars), metric label (max 30 chars), numeric value. Example: ML student performance vs benchmarks.";

// Make the schema generic: allow any label/value pairs for comparison
const marketValidationSchema = z.object({
  companyName: z.string().min(2).max(50).default("Intel ML Academy").meta({
    description: "Company name displayed in header",
  }),
  date: z.string().min(5).max(50).default("June 13, 2038").meta({
    description: "Today Date displayed in header",
  }),
  title: z.string().min(3).max(20).default("Student Success").meta({
    description: "Title of the slide",
  }),
  description: z
    .string()
    .min(150)
    .max(300)
    .default(
      "Our students consistently outperform industry benchmarks in ML assessments. These results validate our hands-on teaching approach and demonstrate curriculum effectiveness.",
    )
    .meta({
      description:
        "Main description text for the slide explaining market validation",
    }),
  // Generic comparisonData: label for row, label for metric, and value
  comparisonData: z
    .array(
      z.object({
        label: z.string().min(2).max(50).meta({
          description:
            "Name of comparison entity (e.g., company, product, etc.)",
        }),
        metricLabel: z.string().min(2).max(50).meta({
          description:
            "Label for the metric being compared (e.g., Users, Revenue, etc.)",
        }),
        value: z.number().min(0).meta({
          description: "Numeric value for the metric",
        }),
      }),
    )
    .min(2)
    .max(5)
    .default([
      { label: "Our Students", metricLabel: "Avg. Score (%)", value: 92 },
      { label: "Industry Average", metricLabel: "Avg. Score (%)", value: 78 },
      { label: "Traditional Courses", metricLabel: "Avg. Score (%)", value: 71 },
    ])
    .meta({
      description:
        "Comparison data for market validation, allowing flexible labels and values",
    }),
  image: ImageSchema.optional().meta({
    description: "Optional decorative image",
  }),
});

export const Schema = marketValidationSchema;

export type MarketValidationSlideData = z.infer<typeof marketValidationSchema>;

interface MarketValidationSlideLayoutProps {
  data?: Partial<MarketValidationSlideData>;
}

const MarketValidationSlideLayout: React.FC<
  MarketValidationSlideLayoutProps
> = ({ data: slideData }) => {
  const comparisonData = slideData?.comparisonData || [];

  // Chart color palette (red and pink theme)
  const chartColors = ["#C81326", "#dc2626", "#FF5662", "#fb7185", "#fda4af"];

  // Determine the metric label to use (assume all rows use the same metricLabel)
  const metricLabel =
    comparisonData.length > 0 ? comparisonData[0].metricLabel : "Metric";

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
          {/* Left Column */}
          <div className="flex-1 pr-12 flex flex-col justify-center">
            <h1 className="font-intel-light text-5xl font-bold text-[#C81326] mb-8 leading-tight text-left">
              {slideData?.title}
            </h1>
            <div className="w-24 h-1 bg-[#FF5662] mb-6"></div>
            <p className="font-intel-regular text-base text-gray-700 leading-relaxed mb-8 text-left">
              {slideData?.description}
            </p>
          </div>

          {/* Right Column - Chart on top, Table on bottom */}
          <div className="flex-1 flex flex-col justify-center items-center gap-6">
            {/* Bar Chart */}
            <Card className="w-full p-4 flex flex-col items-center">
              <div className="w-full h-64">
                <ChartContainer
                  config={{
                    value: { label: metricLabel, color: "#C81326" },
                  }}
                >
                  <BarChart
                    data={comparisonData}
                    layout="vertical"
                    margin={{ left: 32, right: 16, top: 16, bottom: 16 }}
                  >
                    <XAxis type="number" hide />
                    <YAxis
                      dataKey="label"
                      type="category"
                      width={120}
                      tick={{ fill: "#C81326", fontWeight: 600 }}
                    />
                    <Tooltip />
                    {/* Legend removed */}
                    <Bar
                      dataKey="value"
                      name={metricLabel}
                      radius={[8, 8, 8, 8]}
                    >
                      {comparisonData.map((entry, idx) => (
                        <Cell
                          key={entry.label}
                          fill={chartColors[idx % chartColors.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
              </div>
            </Card>
            {/* Table of comparison data */}
            <Card className="w-full">
              <Table>
                <TableHeader>
                  <tr>
                    <th className="text-left px-4 py-2 text-[#C81326]">
                      {comparisonData.length > 0 ? "Name" : "Name"}
                    </th>
                    <th className="text-left px-4 py-2 text-[#C81326]">
                      {metricLabel}
                    </th>
                  </tr>
                </TableHeader>
                <TableBody>
                  {comparisonData.map((entry) => (
                    <tr key={entry.label}>
                      <td className="px-4 py-2">{entry.label}</td>
                      <td className="px-4 py-2">
                        {entry.value.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </TableBody>
              </Table>
            </Card>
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

export default MarketValidationSlideLayout;
