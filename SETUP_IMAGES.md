# Image Setup Guide

To complete your Intshebe Grooming e-commerce site, please add the following images to the `public` folder:

## Required Images

### 1. Logo Image
**Filename:** `public/logo.png` or `public/logo.jpg`

**Description:** The circular Intshebe Grooming logo with the two faces and "Beauty lies in the eyes of the beholder" text around the border.

**Usage:** Displayed in the preloader animation when the site loads.

---

### 2. Team Image
**Filename:** `public/team.png` or `public/team.jpg`

**Description:** The team illustration showing all six team members:
- Simmie (PR Lead)
- Francis Khoza (Owner)
- Nobuhle (Marketing Lead)
- Samukele (Sales Lead)
- Sbongeleni Dhlomo (CEO)
- Lwethu (Production & Development)

**Usage:** Displayed in the "Meet The Team" section.

---

### 3. Product Image
**Filename:** `public/product-butter.jpg`

**Description:** High-quality photo of the Intshebe Beard Butter tin showing:
- The circular logo on the lid
- Black tin container
- Professional product photography

**Usage:** Main product image in the shop section.

---

## How to Add Images

1. Create a `public` folder in the root directory if it doesn't exist:
   ```bash
   mkdir public
   ```

2. Save your images with the exact filenames listed above

3. The site will automatically detect and display them

4. If images don't load, check:
   - File names match exactly (case-sensitive)
   - Files are in the `public` folder (not a subfolder)
   - Image formats are supported (.jpg, .png)

---

## Image Specifications

### Recommended Sizes:
- **Logo:** 500x500px minimum (square)
- **Team:** 1200x800px minimum (landscape)
- **Product:** 1000x1000px minimum (square)

### Format:
- PNG for logo (supports transparency)
- JPG for team and product photos

### Quality:
- High resolution for crisp display on all devices
- Optimized file size (under 500KB each)

---

## Fallback Behavior

The site includes fallback logic:
- If `logo.png` doesn't exist, it tries `logo.jpg`
- If `team.png` doesn't exist, it tries `team.jpg`
- Product image will show placeholder if not found

---

## Testing

After adding images:
1. Refresh the browser
2. Check the preloader shows the logo
3. Scroll to "Meet The Team" section
4. View the product in the shop section
5. Verify all images load correctly
