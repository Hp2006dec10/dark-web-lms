from PIL import Image, ImageDraw, ImageFont
import os

def create_icon(size, filename):
    # Create image with transparent background
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Calculate padding & radius
    padding = max(1, size // 10)
    rect_box = [padding, padding, size - padding, size - padding]
    radius = max(2, size // 5)

    # Base gradient/dark background fill
    # Dark dark-cyan / obsidian background (#0b0f19)
    draw.rounded_rectangle(rect_box, radius=radius, fill=(11, 15, 25, 255), outline=(0, 229, 255, 200), width=max(1, size // 24))

    # Inner glowing shape or letter
    if size >= 48:
        # Draw a stylized 'D' or glowing grid/symbol
        cx, cy = size // 2, size // 2
        r = size // 3
        # Cyan accent circle / ring
        draw.ellipse([cx - r + 2, cy - r + 2, cx + r - 2, cy + r - 2], outline=(0, 229, 255, 255), width=max(2, size // 20))
        # Purple core dot
        r_inner = r // 2
        draw.ellipse([cx - r_inner, cy - r_inner, cx + r_inner, cy + r_inner], fill=(157, 78, 221, 255))
    else:
        # Compact icon for 16x16
        cx, cy = size // 2, size // 2
        draw.rectangle([cx - 3, cy - 3, cx + 3, cy + 3], fill=(0, 229, 255, 255))

    img.save(filename, "PNG")
    print(f"Generated {filename} ({size}x{size})")

os.makedirs("icons", exist_ok=True)
create_icon(16, "icons/icon16.png")
create_icon(48, "icons/icon48.png")
create_icon(128, "icons/icon128.png")
print("All icons generated successfully.")
