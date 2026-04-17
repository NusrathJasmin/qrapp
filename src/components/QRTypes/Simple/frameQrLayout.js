/**
 * Slot inside the frame SVG viewBox where the QR is placed (ratios relative to vb.w / vb.h).
 */
export function computeFrameSlot(vb, layout = {}) {
  const raw =
    typeof layout.frameQrInsetRatio === "number" ? layout.frameQrInsetRatio : 0.18;
  const inset = Math.min(Math.max(raw, 0), 0.49);
  const ox = typeof layout.frameQrOffsetX === "number" ? layout.frameQrOffsetX : 0;
  const oy = typeof layout.frameQrOffsetY === "number" ? layout.frameQrOffsetY : 0;
  return {
    x: vb.w * inset + vb.w * ox,
    y: vb.h * inset + vb.h * oy,
    w: vb.w * (1 - 2 * inset),
    h: vb.h * (1 - 2 * inset),
  };
}

export function computeFramedQrTransform(slot, qrBase, frameQrScale) {
  let scale = Math.min(slot.w / qrBase, slot.h / qrBase);
  const mult =
    typeof frameQrScale === "number" && frameQrScale > 0 ? frameQrScale : 1;
  scale *= mult;
  const tx = slot.x + (slot.w - qrBase * scale) / 2;
  const ty = slot.y + (slot.h - qrBase * scale) / 2;
  return { scale, tx, ty };
}
