# 📐 Slide Resolution - Complete Breakdown

## Summary

**The slides are NOT 1920×1080px. They are actually 1280×720px (16:9 aspect ratio).**

---

## 🎯 Where Resolution is Defined

### 1. **Puppeteer Viewport Settings** (Primary Source)

The actual slide resolution is set when Puppeteer captures the slides for export:

#### File: `app/api/presentation_to_pptx_model/route.ts`
**Line 98:**
```typescript
await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
```

#### File: `app/api/template/route.ts`
**Line 35:**
```typescript
await page.setViewport({ width: 1280, height: 720 });
```

#### File: `app/api/export-as-pdf/route.ts`
**Line 33:**
```typescript
await page.setViewport({ width: 1280, height: 720 });
```

**This is the ACTUAL resolution used for:**
- ✅ Exporting to PPTX
- ✅ Exporting to PDF
- ✅ Screenshot generation
- ✅ Final presentation output

---

### 2. **Slide Template CSS Classes**

Most slide templates use these Tailwind classes:

```tsx
className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video"
```

**Found in:**
- `presentation-templates/swift/*.tsx` (all 9 slides)
- `presentation-templates/standard/*.tsx` (all 10 slides)
- Many other templates

**What this means:**
- `max-w-[1280px]` = Maximum width of 1280 pixels
- `max-h-[720px]` = Maximum height of 720 pixels
- `aspect-video` = Maintains 16:9 aspect ratio

---

### 3. **Intel Theme Exception**

The Intel Transition Slide you're working on uses hardcoded dimensions:

#### File: `presentation-templates/intel-theme/IntelTransitionSlide.tsx`

**Lines 31-36 (Top Border):**
```typescript
style={{ 
  left: 0,
  top: 0,
  width: '1920px',    // ← Hardcoded 1920px
  height: '72px',
  background: '#C81326',
  flexShrink: 0
}}
```

**Lines 57-62 (Left Border):**
```typescript
style={{ 
  left: 0,
  top: 0,
  width: '72px',
  height: '1080px',   // ← Hardcoded 1080px
  background: '#C81326',
  flexShrink: 0
}}
```

**This creates a mismatch!** The Intel slide is designed for 1920×1080 but will be rendered at 1280×720.

---

## 🔍 The Problem

### Current State:
1. **Puppeteer viewport**: 1280×720px (what actually renders)
2. **Intel slide design**: 1920×1080px (what you coded)
3. **Result**: The slide will be **scaled down** and may look different than expected

### Visual Comparison:

```
Designed for:     1920 × 1080 (Full HD)
Actually renders: 1280 × 720  (HD)
Scale factor:     0.667× (66.7% of designed size)
```

---

## ✅ Solutions

### Option 1: Update Intel Slide to 1280×720 (Recommended)

Change `IntelTransitionSlide.tsx` to match the actual viewport:

```typescript
// Top border
width: '1280px',  // was 1920px
height: '48px',   // was 72px (scaled proportionally)

// Bottom border  
width: '1280px',  // was 1920px
height: '48px',   // was 72px

// Left border
width: '48px',    // was 72px
height: '720px',  // was 1080px

// Right border
width: '48px',    // was 72px
height: '720px',  // was 1080px

// Content area
left: '48px',     // was 72px
top: '48px',      // was 72px
width: '1184px',  // was 1776px (1280 - 48 - 48)
height: '624px',  // was 936px (720 - 48 - 48)

// Pink square
width: '48px',    // was 72px
height: '48px',   // was 72px

// Logo position
right: '96px',    // was 144px (48 + 48)
```

### Option 2: Change Global Resolution to 1920×1080

Update all three API routes to use 1920×1080:

**Files to change:**
1. `app/api/presentation_to_pptx_model/route.ts` (line 98)
2. `app/api/template/route.ts` (line 35)
3. `app/api/export-as-pdf/route.ts` (line 33)

```typescript
await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
```

**Impact:**
- ⚠️ All existing slides will need to be tested
- ⚠️ File sizes will increase (larger resolution)
- ⚠️ Export times may be slower
- ✅ Intel slide will render correctly

### Option 3: Use Relative Units

Instead of hardcoded pixels, use percentages or viewport units:

```typescript
// Example
width: '100%',
height: '10%',  // 10% of viewport height
```

---

## 📊 Complete Resolution Map

| Location | Width | Height | Aspect Ratio | Purpose |
|----------|-------|--------|--------------|---------|
| **Puppeteer Viewport** | 1280px | 720px | 16:9 | Actual render size |
| **Swift Templates** | 1280px | 720px | 16:9 | CSS max-width/height |
| **Standard Templates** | 1280px | 720px | 16:9 | CSS max-width/height |
| **Intel Transition Slide** | 1920px | 1080px | 16:9 | Hardcoded (MISMATCH) |
| **Preview HTML Files** | 1920px | 1080px | 16:9 | Standalone preview |

---

## 🎯 Recommended Action

**Change the Puppeteer viewport to 1920×1080** to match modern presentation standards:

### Why 1920×1080 is better:
- ✅ Full HD standard for presentations
- ✅ Better quality for large screens
- ✅ Matches PowerPoint default (16:9 Full HD)
- ✅ Matches your Intel slide design
- ✅ More detail and clarity

### Files to update:

1. **`app/api/presentation_to_pptx_model/route.ts`** - Line 98
2. **`app/api/template/route.ts`** - Line 35  
3. **`app/api/export-as-pdf/route.ts`** - Line 33

Change from:
```typescript
await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
```

To:
```typescript
await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
```

Then update all template CSS from:
```tsx
className="max-w-[1280px] max-h-[720px]"
```

To:
```tsx
className="max-w-[1920px] max-h-[1080px]"
```

---

## 📝 Summary

**Current Resolution**: 1280×720px (HD)  
**Your Intel Slide**: 1920×1080px (Full HD)  
**Mismatch**: Yes - slide will be scaled down  
**Solution**: Update viewport to 1920×1080 in 3 API route files

The resolution is controlled by **Puppeteer's viewport settings**, not by the individual slide components. Your Intel slide is designed for Full HD but renders at HD, causing a scale mismatch.
