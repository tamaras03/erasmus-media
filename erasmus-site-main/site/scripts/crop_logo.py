from PIL import Image

input_path = 'media/Logo_white.png'
output_path = 'media/Logo_cropped.png'

img = Image.open(input_path).convert('RGBA')
# Create mask of non-white pixels
datas = img.getdata()

# Build alpha mask where pixels not close to white (allow tolerance)
threshold = 250
bbox = None
width, height = img.size

for y in range(height):
    for x in range(width):
        r, g, b, a = img.getpixel((x, y))
        if not (r >= threshold and g >= threshold and b >= threshold):
            if bbox is None:
                bbox = [x, y, x, y]
            else:
                bbox[0] = min(bbox[0], x)
                bbox[1] = min(bbox[1], y)
                bbox[2] = max(bbox[2], x)
                bbox[3] = max(bbox[3], y)

if bbox is None:
    # No non-white pixels found; fallback to original
    img.save(output_path)
    print('No non-white pixels found; saved original as', output_path)
else:
    # add some padding
    pad = int(min(width, height) * 0.03)
    left = max(bbox[0] - pad, 0)
    upper = max(bbox[1] - pad, 0)
    right = min(bbox[2] + pad, width)
    lower = min(bbox[3] + pad, height)
    cropped = img.crop((left, upper, right, lower))
    cropped.save(output_path)
    print('Saved', output_path)
