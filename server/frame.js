import sharp from 'sharp';

// আপলোড করা ফ্রেম যাচাই করে নতুন করে লেখা হয়, তাই মূল ফাইলের বাড়তি তথ্য থাকে না
export async function readFrame(buf) {
  let img, m;
  try { img = sharp(buf, { limitInputPixels: 6000 * 6000 }); m = await img.metadata(); } catch { return { error: 'badpng' }; }
  if (m.format != 'png') return { error: 'type' };
  if (Math.abs(m.width / m.height - 1) > .02) return { error: 'square' };
  if (!m.hasAlpha) return { error: 'solid' };
  try {
    const { data } = await img.resize(1080, 1080, { fit: 'fill' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    let clear = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] < 40) clear++;
    if (clear * 400 / data.length < 5) return { error: 'solid' };
    const out = () => sharp(data, { raw: { width: 1080, height: 1080, channels: 4 } });
    const [png, small] = await Promise.all([out().png({ compressionLevel: 9 }).toBuffer(), out().resize(480).webp({ quality: 82 }).toBuffer()]);
    return { png, small };
  } catch { return { error: 'badpng' }; }
}

// ফেসবুক-হোয়াটসঅ্যাপে লিংক দিলে যে ছবি দেখা যায়
export const preview = png => sharp(png).flatten({ background: '#e9e3d6' }).jpeg({ quality: 84 }).toBuffer();
