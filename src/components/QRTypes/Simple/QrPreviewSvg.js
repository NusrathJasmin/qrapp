import React, { useEffect, useMemo, useRef } from "react";
import { computeFrameSlot, computeFramedQrTransform } from "./frameQrLayout";
import { buildQrSvg } from "./qrSvgBuilder";
import { extractSvgInner, extractSvgViewBox } from "./svgUtils";

export default function QrPreviewSvg({ size, qrProps, frameSvgUrl, frameLayout }) {
  const rootSvgRef = useRef(null);

  const qrSvgString = useMemo(() => buildQrSvg({ size, ...qrProps }), [size, qrProps]);

  useEffect(() => {
    const rootSvg = rootSvgRef.current;
    if (!rootSvg) return;

    const renderPlainQr = () => {
      rootSvg.setAttribute("viewBox", `0 0 ${size} ${size}`);
      rootSvg.innerHTML = extractSvgInner(qrSvgString);
    };

    const renderIntoFrame = async () => {
      const res = await fetch(frameSvgUrl, { cache: "force-cache" });
      const frameText = await res.text();
      const vb = extractSvgViewBox(frameText) || { x: 0, y: 0, w: size, h: size };
      const frameInner = extractSvgInner(frameText);

      const slot = computeFrameSlot(vb, frameLayout);
      const qrBase = 1000;
      const qrInner = extractSvgInner(buildQrSvg({ size: qrBase, ...qrProps }));

      const { scale, tx, ty } = computeFramedQrTransform(
        slot,
        qrBase,
        frameLayout?.frameQrScale
      );

      rootSvg.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
      rootSvg.innerHTML = `
        <g data-frame="1">${frameInner}</g>
        <g data-qr="1" transform="translate(${tx} ${ty}) scale(${scale})">
          ${qrInner}
        </g>
      `;
    };

    (async () => {
      try {
        if (frameSvgUrl) await renderIntoFrame();
        else renderPlainQr();
      } catch {
        renderPlainQr();
      }
    })();
  }, [frameSvgUrl, frameLayout, qrProps, qrSvgString, size]);

  const containerStyle = {
    width: size,
    height: size,
    minWidth: size,
    minHeight: size,
    display: "block",
    overflow: "hidden",
  };

  return (
    <div
      className="qr-output"
      style={{
        width: size,
        height: size,
        minWidth: size,
        minHeight: size,
      }}
    >
      <svg
        ref={rootSvgRef}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        preserveAspectRatio="xMidYMid meet"
        style={containerStyle}
      />
    </div>
  );
}

