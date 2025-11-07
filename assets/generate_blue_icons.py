"""
Generate professional blue-themed icons for F.O.C.U.S. extension
Creates 16x16, 48x48, and 128x128 PNG icons with a modern design
"""

from PIL import Image, ImageDraw, ImageFont
import os

# Professional blue color scheme
PRIMARY_BLUE = '#0ea5e9'      # Sky blue
DARK_BLUE = '#0284c7'         # Darker blue
BG_DARK = '#0f172a'           # Slate black background
ACCENT_BLUE = '#3b82f6'       # Bright blue

def hex_to_rgb(hex_color):
    """Convert hex color to RGB tuple"""
    hex_color = hex_color.lstrip('#')
    return tuple(int(hex_color[i:i+2], 16) for i in (0, 2, 4))

def create_focus_icon(size):
    """
    Create a professional F.O.C.U.S. icon with concentric circles (focus rings)
    representing concentration and focus
    """
    # Create image with transparent background
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Calculate center and ring dimensions
    center_x = size // 2
    center_y = size // 2

    # Background circle (dark slate)
    bg_radius = int(size * 0.48)
    draw.ellipse(
        [center_x - bg_radius, center_y - bg_radius,
         center_x + bg_radius, center_y + bg_radius],
        fill=hex_to_rgb(BG_DARK)
    )

    # Outer ring (primary blue)
    outer_ring_radius = int(size * 0.45)
    outer_ring_width = max(2, int(size * 0.08))
    draw.ellipse(
        [center_x - outer_ring_radius, center_y - outer_ring_radius,
         center_x + outer_ring_radius, center_y + outer_ring_radius],
        outline=hex_to_rgb(PRIMARY_BLUE),
        width=outer_ring_width
    )

    # Middle ring (darker blue)
    mid_ring_radius = int(size * 0.32)
    mid_ring_width = max(2, int(size * 0.06))
    draw.ellipse(
        [center_x - mid_ring_radius, center_y - mid_ring_radius,
         center_x + mid_ring_radius, center_y + mid_ring_radius],
        outline=hex_to_rgb(DARK_BLUE),
        width=mid_ring_width
    )

    # Inner ring/center (accent blue)
    inner_radius = int(size * 0.15)
    draw.ellipse(
        [center_x - inner_radius, center_y - inner_radius,
         center_x + inner_radius, center_y + inner_radius],
        fill=hex_to_rgb(ACCENT_BLUE)
    )

    # Add subtle glow effect for larger icons
    if size >= 48:
        # Create a slightly larger version for glow
        glow_img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
        glow_draw = ImageDraw.Draw(glow_img)

        glow_radius = int(size * 0.50)
        glow_draw.ellipse(
            [center_x - glow_radius, center_y - glow_radius,
             center_x + glow_radius, center_y + glow_radius],
            outline=(*hex_to_rgb(PRIMARY_BLUE), 40),
            width=max(3, int(size * 0.05))
        )

        # Composite glow under main image
        img = Image.alpha_composite(glow_img, img)

    return img

def create_alternative_f_icon(size):
    """
    Alternative design: Minimalist 'F' letter logo
    """
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Background rounded square
    padding = int(size * 0.1)
    corner_radius = int(size * 0.15)

    # Draw rounded rectangle background
    draw.rounded_rectangle(
        [padding, padding, size - padding, size - padding],
        radius=corner_radius,
        fill=hex_to_rgb(BG_DARK)
    )

    # Draw border
    border_width = max(2, int(size * 0.04))
    draw.rounded_rectangle(
        [padding, padding, size - padding, size - padding],
        radius=corner_radius,
        outline=hex_to_rgb(PRIMARY_BLUE),
        width=border_width
    )

    # Draw stylized 'F'
    letter_padding = int(size * 0.25)
    line_width = max(3, int(size * 0.1))

    # Vertical line of F
    draw.line(
        [(letter_padding, letter_padding),
         (letter_padding, size - letter_padding)],
        fill=hex_to_rgb(PRIMARY_BLUE),
        width=line_width
    )

    # Top horizontal line
    draw.line(
        [(letter_padding, letter_padding),
         (size - letter_padding - 5, letter_padding)],
        fill=hex_to_rgb(PRIMARY_BLUE),
        width=line_width
    )

    # Middle horizontal line (shorter)
    mid_y = size // 2
    draw.line(
        [(letter_padding, mid_y),
         (size - letter_padding - int(size * 0.15), mid_y)],
        fill=hex_to_rgb(ACCENT_BLUE),
        width=line_width
    )

    return img

# Generate icons
print("Generating professional blue-themed F.O.C.U.S. icons...")

sizes = [16, 48, 128]

for size in sizes:
    # Generate concentric circles design (primary design)
    icon = create_focus_icon(size)
    filename = f'icon-{size}.png'
    icon.save(filename)
    print(f"[OK] Created {filename} - Concentric circles design")

print("\n[OK] All icons generated successfully!")
print("\nProfessional blue theme (#0ea5e9) applied.")
print("Icons represent focus and concentration with modern design.")
