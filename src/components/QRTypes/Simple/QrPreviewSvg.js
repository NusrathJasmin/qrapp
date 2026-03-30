import React, { useEffect, useMemo, useRef } from "react";
import { buildQrSvg } from "./qrSvgBuilder";
import { extractSvgInner, extractSvgViewBox } from "./svgUtils";

function computeFrameSlot(vb) {
  return {
    x: vb.w * 0.18,
    y: vb.h * 0.18,
    w: vb.w * 0.64,
    h: vb.h * 0.64,
  };
}

export default function QrPreviewSvg({ size, qrProps, frameSvgUrl }) {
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

      const slot = computeFrameSlot(vb);
      const qrBase = 1000;
      const qrInner = extractSvgInner(buildQrSvg({ size: qrBase, ...qrProps }));

      const scale = Math.min(slot.w / qrBase, slot.h / qrBase);
      const tx = slot.x + (slot.w - qrBase * scale) / 2;
      const ty = slot.y + (slot.h - qrBase * scale) / 2;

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
  }, [frameSvgUrl, qrProps, qrSvgString, size]);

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

