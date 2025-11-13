import React from "react";
import * as z from "zod";
import { ImageSchema } from "@/presentation-templates/defaultSchemes";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = "product-overview-slide";
export const layoutName = "Product Overview Slide";
export const layoutDescription =
  "COURSE MODULES ONLY: Use this slide to showcase 2 main course modules or learning tracks. Main description 150-300 characters. Each module: title (max 40 chars), description (max 150 chars). Include relevant images. Example: ML curriculum tracks.";

const productOverviewSlideSchema = z.object({
  companyName: z.string().min(2).max(50).default("Intel ML Academy").meta({
    description: "Company name displayed in header",
  }),
  date: z.string().min(5).max(50).default("June 13, 2038").meta({
    description: "Today Date displayed in header",
  }),
  title: z.string().min(3).max(40).default("Course Modules").meta({
    description: "Main title of the slide",
  }),
  mainDescription: z
    .string()
    .min(150)
    .max(300)
    .default(
      "Our machine learning curriculum is divided into specialized modules, each focusing on different aspects of ML. From foundational concepts to advanced deep learning, students can choose tracks that align with their interests and career goals.",
    )
    .meta({
      description: "Main content text describing the product overview",
    }),
  products: z
    .array(
      z.object({
        title: z.string().min(3).max(50).meta({
          description: "Product title",
        }),
        description: z.string().min(20).max(150).meta({
          description: "Product description",
        }),
        image: ImageSchema.meta({
          description: "Product image",
        }),
        isBlueBackground: z.boolean().default(false).meta({
          description: "Whether the product box has a blue background",
        }),
      }),
    )
    .min(2)
    .max(2)
    .default([
      {
        title: "Supervised Learning",
        description:
          "Master classification and regression algorithms including decision trees, random forests, and support vector machines.",
        image: {
          __image_url__:
            "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop",
          __image_prompt__: "Person working on electronics with headphones",
        },
        isBlueBackground: true,
      },
      {
        title: "Deep Learning",
        description:
          "Build neural networks with TensorFlow and Keras. Learn CNNs for computer vision and RNNs for sequence data.",
        image: {
          __image_url__:
            "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=300&h=200&fit=crop",
          __image_prompt__:
            "Woman working at computer with technical equipment",
        },
        isBlueBackground: true,
      },
    ])
    .meta({
      description: "List of products or services to showcase",
    }),
});

export const Schema = productOverviewSlideSchema;

export type ProductOverviewSlideData = z.infer<
  typeof productOverviewSlideSchema
>;

interface ProductOverviewSlideLayoutProps {
  data?: Partial<ProductOverviewSlideData>;
}

const ProductOverviewSlideLayout: React.FC<ProductOverviewSlideLayoutProps> = ({
  data: slideData,
}) => {
  const products = slideData?.products || [];

  // Make the product boxes smaller
  const PRODUCT_BOX_HEIGHT = 400; // px (smaller than before)
  const PRODUCT_BOX_WIDTH = 200; // px (smaller than before)
  const TEXT_SECTION_HEIGHT = Math.round(PRODUCT_BOX_HEIGHT * 0.56); // ~190px
  const IMAGE_SECTION_HEIGHT = PRODUCT_BOX_HEIGHT - TEXT_SECTION_HEIGHT; // ~150px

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
          {/* Title and Description on the left */}
          <div className="flex flex-col items-start justify-center w-[48%] pr-8">
            <h1 className="font-intel-light text-5xl font-bold text-[#C81326] mb-8 leading-tight text-left">
              {slideData?.title}
            </h1>
            <div className="w-24 h-1 bg-[#FF5662] mb-6"></div>
            <p className="font-intel-regular text-base text-gray-700 leading-relaxed mb-8 text-left">
              {slideData?.mainDescription}
            </p>
          </div>

          {/* Product Grid on the right */}
          <div className="flex flex-row items-center justify-end w-[62%] gap-8">
            {/* First Column: Normal order (Text above, Image below) */}
            <div className="flex flex-col items-center gap-4 justify-center h-full">
              {products[0] && (
                <div
                  className="flex flex-col items-stretch"
                  style={{
                    width: `${PRODUCT_BOX_WIDTH + 40}px`,
                    height: `${PRODUCT_BOX_HEIGHT + 60}px`,
                  }}
                >
                  {/* Top Section - Red background with text */}
                  <div
                    className={`${products[0].isBlueBackground ? "bg-gradient-to-br from-red-600 to-pink-500" : "bg-gray-100"} p-5 flex flex-col justify-center text-center rounded-t-md`}
                    style={{ height: `${TEXT_SECTION_HEIGHT + 32}px` }}
                  >
                    <h2
                      className={`text-xl font-semibold mb-3 ${products[0].isBlueBackground ? "text-white" : "text-[#C81326]"}`}
                    >
                      {products[0].title}
                    </h2>
                    <p
                      className={`text-sm leading-relaxed ${products[0].isBlueBackground ? "text-white" : "text-gray-700"}`}
                    >
                      {products[0].description}
                    </p>
                  </div>
                  {/* Bottom Section - Image */}
                  <div
                    className="rounded-b-md overflow-hidden"
                    style={{ height: `${IMAGE_SECTION_HEIGHT + 28}px` }}
                  >
                    <img
                      src={products[0].image.__image_url__}
                      alt={
                        products[0].image.__image_prompt__ || products[0].title
                      }
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
            {/* Second Column: Reverse order (Image above, Text below) */}
            <div className="flex flex-col items-center gap-4 justify-center h-full">
              {products[1] && (
                <div
                  className="flex flex-col items-stretch"
                  style={{
                    width: `${PRODUCT_BOX_WIDTH + 40}px`,
                    height: `${PRODUCT_BOX_HEIGHT + 60}px`,
                  }}
                >
                  {/* Top Section - Image */}
                  <div
                    className="rounded-t-md overflow-hidden"
                    style={{ height: `${IMAGE_SECTION_HEIGHT + 28}px` }}
                  >
                    <img
                      src={products[1].image.__image_url__}
                      alt={
                        products[1].image.__image_prompt__ || products[1].title
                      }
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Bottom Section - Red background with text */}
                  <div
                    className={`${products[1].isBlueBackground ? "bg-gradient-to-br from-red-600 to-pink-500" : "bg-gray-100"} p-5 flex flex-col justify-center text-center rounded-b-md`}
                    style={{ height: `${TEXT_SECTION_HEIGHT + 32}px` }}
                  >
                    <h2
                      className={`text-xl font-semibold mb-3 ${products[1].isBlueBackground ? "text-white" : "text-[#C81326]"}`}
                    >
                      {products[1].title}
                    </h2>
                    <p
                      className={`text-sm leading-relaxed ${products[1].isBlueBackground ? "text-white" : "text-gray-700"}`}
                    >
                      {products[1].description}
                    </p>
                  </div>
                </div>
              )}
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

export default ProductOverviewSlideLayout;
