# Make a contact sheet of all slides: python3 sheet.py <slide_dir> <out.png>
import sys, glob
from PIL import Image
files = sorted(glob.glob(sys.argv[1] + '/*.png'))
ims = [Image.open(f).convert('RGB') for f in files]
w, h = ims[0].width // 3, ims[0].height // 3
cols = 4; rows = (len(ims) + cols - 1) // cols
sheet = Image.new('RGB', (cols * (w + 10) + 10, rows * (h + 10) + 10), 'white')
for k, im in enumerate(ims):
    sheet.paste(im.resize((w, h)), (10 + (k % cols) * (w + 10), 10 + (k // cols) * (h + 10)))
sheet.save(sys.argv[2])
