import React, { useContext, useMemo } from "react";
import { QRContext } from "../../Context/QRContext";
import QrPreviewSvg from "./Simple/QrPreviewSvg";
import { useQrDownload } from "./Simple/useQrDownload";

const SimpleQRCodeGenerator = ({ size = 260 }) => {
  const { qrProps, download, setDownload, downloadFormat, downloadSize } = useContext(QRContext);

  const {
    data,
    color: dotColor,
    cornerSquareType,
    cornerSquareColor,
    cornerDotColor,
    cornerDotType,
    bgColor,
    bgImage,
    bgImageFit,
    bgImageOpacity,
    dotType,
    logo,
    qrOutlineShape,
    qrOutlineColor,
    qrOutlineThickness,
    qrOutlineDasharray,
    qrOutlineRound,
    frameSvgUrl,
    frameQrInsetRatio,
    frameQrOffsetX,
    frameQrOffsetY,
    frameQrScale,
    qrPreviewSize,
  } = { ...qrProps };

  const frameLayout = useMemo(
    () => ({
      frameQrInsetRatio,
      frameQrOffsetX,
      frameQrOffsetY,
      frameQrScale,
    }),
    [frameQrInsetRatio, frameQrOffsetX, frameQrOffsetY, frameQrScale]
  );

  const previewSize = typeof qrPreviewSize === "number" ? qrPreviewSize : size;

  const effectiveQrProps = useMemo(
    () => ({
      data,
      dotColor,
      bgColor,
      bgImage,
      bgImageFit,
      bgImageOpacity,
      dotType,
      cornerSquareType,
      cornerSquareColor,
      cornerDotType,
      cornerDotColor,
      qrOutlineShape,
      qrOutlineColor,
      qrOutlineThickness,
      qrOutlineDasharray,
      qrOutlineRound,
      logo,
    }),
    [
      data,
      dotColor,
      bgColor,
      bgImage,
      bgImageFit,
      bgImageOpacity,
      dotType,
      cornerSquareType,
      cornerSquareColor,
      cornerDotType,
      cornerDotColor,
      qrOutlineShape,
      qrOutlineColor,
      qrOutlineThickness,
      qrOutlineDasharray,
      qrOutlineRound,
      logo,
    ]
  );

  useQrDownload({
    download,
    setDownload,
    size: downloadSize || previewSize,
    qrProps: effectiveQrProps,
    frameSvgUrl,
    frameLayout,
    format: downloadFormat,
  });

  return (
    <QrPreviewSvg
      size={previewSize}
      frameSvgUrl={frameSvgUrl}
      qrProps={effectiveQrProps}
      frameLayout={frameLayout}
    />
  );
};

export default SimpleQRCodeGenerator;

