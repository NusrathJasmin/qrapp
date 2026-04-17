/**
 * Converts `QRContext.qrProps` (camelCase used by the QR builder) into the backend
 * `style` shape (snake_case used in API payloads).
 */
export function buildQrStylePayload(qrProps) {
  const s = qrProps || {};

  return {
    // Core QR styling
    dot_color: s.color,
    eye_color: s.cornerSquareColor,
    eye_ball_color: s.cornerDotColor,
    bg_color: s.bgColor,
    dot_type: s.dotType,
    eye_frame_type: s.cornerSquareType,
    eye_ball_type: s.cornerDotType,

    // Outline styling
    qr_outline_shape: s.qrOutlineShape,
    qr_outline_color: s.qrOutlineColor,
    qr_outline_thickness: s.qrOutlineThickness,
    qr_outline_dasharray: s.qrOutlineDasharray,
    qr_outline_round: s.qrOutlineRound,
    qr_outline_decorations: s.qrOutlineDecorations,

    // Frame & background styling
    frame_svg_url: s.frameSvgUrl,
    frame_qr_inset_ratio: s.frameQrInsetRatio,
    frame_qr_offset_x: s.frameQrOffsetX,
    frame_qr_offset_y: s.frameQrOffsetY,
    frame_qr_scale: s.frameQrScale,

    bg_image: s.bgImage,
    bg_image_fit: s.bgImageFit,
    bg_image_opacity: s.bgImageOpacity,

    // Kept for compatibility with existing backend payloads
    custom_css: "",
    logo: s.logo,
  };
}

