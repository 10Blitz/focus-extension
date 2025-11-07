# Icons for F.O.C.U.S. Extension

The Chrome extension requires three PNG icon files:
- `icon16.png` (16x16 pixels)
- `icon48.png` (48x48 pixels)
- `icon128.png` (128x128 pixels)

## Quick Setup Options

### Option 1: Use Online Icon Generator (Easiest)

1. Go to [favicon.io](https://favicon.io/favicon-generator/) or similar
2. Choose these settings:
   - **Text**: "F.O.C.U.S." or just "F"
   - **Background**: #0a0e1a (dark blue)
   - **Font Color**: #00ff88 (bright cyan)
   - **Font**: Courier New or monospace
3. Download and rename to icon16.png, icon48.png, icon128.png
4. Place in this `assets/` folder

### Option 2: Convert SVG to PNG

Use the `icon.svg` file in this folder:

**Online converters:**
- [CloudConvert](https://cloudconvert.com/svg-to-png)
- [Convertio](https://convertio.co/svg-png/)

Steps:
1. Upload `icon.svg`
2. Convert to PNG at these sizes: 16x16, 48x48, 128x128
3. Download and rename appropriately
4. Place in this folder

**Using ImageMagick (command line):**
```bash
magick icon.svg -resize 16x16 icon16.png
magick icon.svg -resize 48x48 icon48.png
magick icon.svg -resize 128x128 icon128.png
```

**Using Inkscape (command line):**
```bash
inkscape icon.svg -w 16 -h 16 -o icon16.png
inkscape icon.svg -w 48 -h 48 -o icon48.png
inkscape icon.svg -w 128 -h 128 -o icon128.png
```

### Option 3: Design Your Own

Use any image editor (Photoshop, Figma, GIMP, etc.):
1. Create three square canvases: 16x16, 48x48, 128x128
2. Use the F.O.C.U.S. color scheme:
   - Background: #0a0e1a
   - Primary: #00ff88
   - Accent: #ff6b00
3. Add text "F" or "FOCUS" in Courier New
4. Export as PNG
5. Name as icon16.png, icon48.png, icon128.png

### Option 4: Use Placeholder (Temporary)

Create simple colored squares:

**Using Paint/Preview:**
1. Create 16x16, 48x48, 128x128 canvases
2. Fill with green color
3. Save as PNG

**Using ImageMagick:**
```bash
magick -size 16x16 xc:#00ff88 icon16.png
magick -size 48x48 xc:#00ff88 icon48.png
magick -size 128x128 xc:#00ff88 icon128.png
```

## Icon Design Guidelines

The icons should represent:
- **Monitoring/Watching**: An eye symbol
- **Focus**: Target or crosshair
- **Tech/System**: Grid pattern or circuit board
- **Brand**: "F.O.C.U.S." text or just "F"

Colors:
- Primary: #00ff88 (bright cyan/green)
- Background: #0a0e1a (dark blue-black)
- Accent: #ff6b00 (orange)

Font: Courier New, monospace

Style: Cyberpunk, tech, terminal aesthetic

## Verification

After creating icons, verify they appear correctly:
1. Load extension in Chrome (`chrome://extensions/`)
2. Check that icon appears in extension toolbar
3. Check that icon appears in extension list
4. All three sizes should load without errors

## Troubleshooting

**Extension won't load without icons?**
- Chrome requires at least one icon size to load
- Start with icon128.png first
- Then add icon48.png and icon16.png

**Icons look blurry?**
- Ensure PNG files match exact dimensions
- Use proper image export settings (no compression)
- Design at the correct size (don't scale up small images)

**Still stuck?**
- Use the placeholder option to get extension working
- Replace with better icons later
- Extension functionality is not affected by icon quality
