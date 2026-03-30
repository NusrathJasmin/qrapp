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
  } = { ...qrProps };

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
    size: downloadSize || size,
    qrProps: effectiveQrProps,
    frameSvgUrl,
    format: downloadFormat,
  });

  return (
    <QrPreviewSvg
      size={size}
      frameSvgUrl={frameSvgUrl}
      qrProps={effectiveQrProps}
    />
  );
};

export default SimpleQRCodeGenerator;

