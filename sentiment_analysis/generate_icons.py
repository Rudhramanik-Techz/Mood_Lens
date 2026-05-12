#!/usr/bin/env python3
"""Generate simple placeholder icons for MoodLens extension"""

try:
    from PIL import Image, ImageDraw
except ImportError:
    print("PIL not found. Install with: pip install Pillow")
    print("Or create icons manually using the create_icons.html file")
    exit(1)

def create_icon(size, filename):
    # Create image with transparent background
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Draw circle background
    margin = size // 8
    circle_color = (139, 92, 246, 255)  # Purple
    draw.ellipse([margin, margin, size-margin, size-margin], fill=circle_color)
    
    # Draw eyes
    eye_size = size // 10
    eye_y = size // 2 - size // 8
    eye_offset = size // 5
    eye_color = (255, 255, 255, 255)
    
    draw.ellipse([size//2 - eye_offset - eye_size//2, eye_y - eye_size//2,
                  size//2 - eye_offset + eye_size//2, eye_y + eye_size//2], fill=eye_color)
    draw.ellipse([size//2 + eye_offset - eye_size//2, eye_y - eye_size//2,
                  size//2 + eye_offset + eye_size//2, eye_y + eye_size//2], fill=eye_color)
    
    # Draw smile (arc)
    smile_y = size // 2 + size // 10
    smile_width = size // 3
    smile_height = size // 6
    draw.arc([size//2 - smile_width, smile_y - smile_height,
              size//2 + smile_width, smile_y + smile_height],
             start=0, end=180, fill=eye_color, width=max(2, size//20))
    
    img.save(filename)
    print(f"Created {filename}")

# Generate all three icon sizes
create_icon(16, 'sentiment_analysis/icons/icon16.png')
create_icon(48, 'sentiment_analysis/icons/icon48.png')
create_icon(128, 'sentiment_analysis/icons/icon128.png')

print("\nIcons generated successfully!")
