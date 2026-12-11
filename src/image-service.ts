import sharp from "astro/assets/services/sharp";

export default {
  ...sharp,
  async getSrcSet(options, config, logger) {
    const variants = await sharp.getSrcSet!(options, config, logger);
    const { src, width, height, fit } = options;
    if (typeof src !== "string" && width === src.width && height === src.height && !fit) {
      // Resizing by width alone preserves the source framing at fractional aspect ratios.
      // A second, rounded dimension would make Sharp crop or rescale some variants.
      for (const { transform } of variants) {
        if (transform.width !== width) delete transform.height;
      }
    }
    return variants;
  },
} satisfies typeof sharp;
