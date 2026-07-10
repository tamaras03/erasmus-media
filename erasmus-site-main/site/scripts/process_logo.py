from PIL import Image

input_path = 'media/Logo.jpeg'
output_path = 'media/Logo_white.png'

img = Image.open(input_path).convert('RGBA')
px = img.load()
width, height = img.size

# Replace near-black background with white while preserving colored pixels
threshold = 40
for y in range(height):
    for x in range(width):
        r, g, b, a = px[x, y]
        if r <= threshold and g <= threshold and b <= threshold:
            px[x, y] = (255, 255, 255, a)

img.save(output_path)
print('Saved', output_path)
