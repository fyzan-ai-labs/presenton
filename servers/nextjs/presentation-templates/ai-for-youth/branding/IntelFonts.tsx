/**
 * Intel Fonts Component for AI for Youth
 * 
 * This component loads the IntelOne Display font family and registers
 * the CSS classes used throughout the AI for Youth presentation templates.
 * 
 * Include this component at the top of every slide component.
 * 
 * Usage:
 * ```tsx
 * import IntelFonts from './branding/IntelFonts';
 * 
 * const MySlide = () => (
 *   <>
 *     <IntelFonts />
 *     <div>Your slide content...</div>
 *   </>
 * );
 * ```
 */

import React from 'react';

const IntelFonts: React.FC = () => {
  return (
    <style jsx global>{`
      /* IntelOne Display Light - For main titles/headings */
      @font-face {
        font-family: 'IntelOne Display Light';
        src: url('https://www.intel.com/content/dam/www/global/fonts/intelone-display-light.woff2') format('woff2'),
             url('https://www.intel.com/content/dam/www/global/fonts/intelone-display-light.woff') format('woff');
        font-weight: 300;
        font-style: normal;
        font-display: swap;
      }

      /* IntelOne Display Regular - For subtitles and body text */
      @font-face {
        font-family: 'IntelOne Display Regular';
        src: url('https://www.intel.com/content/dam/www/global/fonts/intelone-display-regular.woff2') format('woff2'),
             url('https://www.intel.com/content/dam/www/global/fonts/intelone-display-regular.woff') format('woff');
        font-weight: 400;
        font-style: normal;
        font-display: swap;
      }

      /* CSS Classes for easy use */
      .font-intel-light {
        font-family: 'IntelOne Display Light', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      }

      .font-intel-regular {
        font-family: 'IntelOne Display Regular', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      }

      /* Legacy support - maps old font-intel-text to IntelOne Display Regular */
      .font-intel-text {
        font-family: 'IntelOne Display Regular', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      }
    `}</style>
  );
};

export default IntelFonts;
