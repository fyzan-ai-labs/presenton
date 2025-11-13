// Intel Content Template - Font Configuration
// This file centralizes all font settings for consistency across slides
// KEEP IT SIMPLE: Only 3 text styles across all slides

export const INTEL_FONTS = {
  // Font families
  titleFont: 'IntelOne Display Light, sans-serif',
  bodyFont: 'IntelOne Display Regular, sans-serif',
  
  // Only 3 text styles for entire template
  styles: {
    // 1. Main Title - Used for all slide titles (h1)
    mainTitle: 'text-5xl',           // 48px - All main slide headings
    
    // 2. Subtitle - Used for all subtitles and section headings (h2, h3)
    subtitle: 'text-lg',             // 18px - Subtitles, card titles, section headings
    
    // 3. Body - Used for all body text (p, span, li)
    body: 'text-base',               // 16px - All body text, descriptions, lists
  }
};

// Standard classes to use across ALL slides
export const FONT_CLASSES = {
  // Use for all h1 titles
  title: 'font-intel-light text-5xl font-bold text-[#C81326] leading-tight',
  
  // Use for all h2/h3 subtitles and section headings
  subtitle: 'font-intel-regular text-lg text-gray-600',
  
  // Use for all body text
  body: 'font-intel-regular text-base text-gray-700 leading-relaxed',
};

// Font face declarations for use in components
export const INTEL_FONT_FACE = `
  @font-face {
    font-family: 'IntelOne Display Light';
    src: url('/fonts/intelone-display-font-family-light.ttf') format('truetype');
    font-weight: 300;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'IntelOne Display Regular';
    src: url('/fonts/intelone-display-font-family-regular.ttf') format('truetype');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
`;
