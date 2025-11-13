import React from 'react';
import { INTEL_FONT_FACE } from './fontConfig';

/**
 * IntelFonts Component
 * Include this component in every slide to load Intel fonts
 */
export const IntelFonts: React.FC = () => {
  return (
    <style jsx global>{`
      ${INTEL_FONT_FACE}
      
      /* Utility classes for Intel fonts */
      .font-intel-light {
        font-family: 'IntelOne Display Light', sans-serif;
      }
      
      .font-intel-regular {
        font-family: 'IntelOne Display Regular', sans-serif;
      }
    `}</style>
  );
};

export default IntelFonts;
