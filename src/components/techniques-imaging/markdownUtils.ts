const IMAGE_MAP: Record<string, string> = {
  'assets/图1_TEM成像模式光路图.png': '/images/fig1_tem_imaging_optics.png',
  'assets/图2_TEM衍射模式光路图.png': '/images/fig2_tem_diffraction_optics.png',
  'assets/图3_STEM模式光路图.png': '/images/fig3_stem_optics.png',
  'assets/图4_不同放大倍率光路对比.png': '/images/fig4_magnification_optics.png',
  'assets/图5_相机长度原理.png': '/images/fig5_camera_length.png',
};

export function mapImagePaths(md: string): string {
  let result = md;
  for (const [from, to] of Object.entries(IMAGE_MAP)) {
    result = result.replaceAll(from, to);
  }
  return result;
}

export function mapImageSrc(src: string): string {
  return IMAGE_MAP[src] || src;
}
