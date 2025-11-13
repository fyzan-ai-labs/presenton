/**
 * AI for Youth Font Configuration
 * 
 * This file defines the standardized font system for all AI for Youth slides.
 * Use these consistent styles across all 25 slides for uniformity and professional appearance.
 * 
 * Font Family:
 * - IntelOne Display Light: For main titles/headings
 * - IntelOne Display Regular: For subtitles, sections, and body text
 * 
 * Three Standard Styles:
 * 1. Main Title: text-5xl (48px) - IntelOne Display Light + font-bold
 * 2. Subtitle/Section: text-lg (18px) - IntelOne Display Regular + font-semibold
 * 3. Body Text: text-base (16px) - IntelOne Display Regular
 */

export const fontConfig = {
  // Font families
  families: {
    light: 'font-intel-light',      // IntelOne Display Light
    regular: 'font-intel-regular',  // IntelOne Display Regular
  },
  
  // Standardized text sizes (use ONLY these three)
  styles: {
    mainTitle: 'text-5xl',    // 48px - All h1 titles
    subtitle: 'text-lg',       // 18px - All h2, h3, subtitles
    body: 'text-base',         // 16px - All paragraphs, body text
  },
  
  // Common font combinations for easy use
  combinations: {
    // For main slide titles
    h1: 'font-intel-light text-5xl font-bold',
    
    // For section headings and subtitles  
    h2: 'font-intel-light text-lg font-semibold',
    h3: 'font-intel-light text-lg font-semibold',
    
    // For body text and paragraphs
    body: 'font-intel-regular text-base',
    bodyLeading: 'font-intel-regular text-base leading-relaxed',
  },
  
  // Intel brand colors
  colors: {
    primary: '#C81326',      // Intel Red
    accent: '#FF5662',       // Pink-red accent
    text: '#1F2937',         // Dark gray for body text
    textLight: '#6B7280',    // Light gray for secondary text
  }
} as const;

export default fontConfig;
