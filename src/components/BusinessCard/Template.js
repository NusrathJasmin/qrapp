import React, { useContext, useRef, useEffect, useCallback, useState } from "react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import template1 from "../../assets/images/Templates/template1.png";
import template2 from "../../assets/images/Templates/template2.png";
import template3 from "../../assets/images/Templates/template3.png";
import template4 from "../../assets/images/Templates/template4.png";
import template5 from "../../assets/images/Templates/template5.png";
import template6 from "../../assets/images/Templates/template6.png";
import template7 from "../../assets/images/Templates/template7.png";
import template8 from "../../assets/images/Templates/template8.png";
import TemplateContext from "../../Context/TemplateContext";

function TemplateSelector() {
  const { tempData, setTempData } = useContext(TemplateContext);
  const scrollRef = useRef(null);
  const scrollAnimFrame = useRef(null);
  const [scrollEdges, setScrollEdges] = useState({
    canScrollLeft: false,
    canScrollRight: false,
  });

  const imageArray = [
    { imgSrc: template1, tempId: "01" },
    { imgSrc: template2, tempId: "02" },
    { imgSrc: template3, tempId: "03" },
    { imgSrc: template4, tempId: "04" },
    { imgSrc: template5, tempId: "05" },
    { imgSrc: template6, tempId: "06" },
    { imgSrc: template7, tempId: "07" },
    { imgSrc: template8, tempId: "08" },
  ];

  const updateScrollEdges = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = scrollWidth - clientWidth;
    const eps = 2;
    const next = {
      canScrollLeft: scrollLeft > eps,
      canScrollRight: maxScroll > eps && scrollLeft < maxScroll - eps,
    };
    setScrollEdges((prev) =>
      prev.canScrollLeft === next.canScrollLeft &&
      prev.canScrollRight === next.canScrollRight
        ? prev
        : next
    );
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollEdges();
    el.addEventListener("scroll", updateScrollEdges, { passive: true });
    const ro = new ResizeObserver(updateScrollEdges);
    ro.observe(el);
    window.addEventListener("resize", updateScrollEdges);
    return () => {
      el.removeEventListener("scroll", updateScrollEdges);
      ro.disconnect();
      window.removeEventListener("resize", updateScrollEdges);
    };
  }, [updateScrollEdges]);

  useEffect(() => {
    return () => {
      if (scrollAnimFrame.current != null) {
        cancelAnimationFrame(scrollAnimFrame.current);
      }
    };
  }, []);

  const scrollCarousel = (direction) => {
    const el = scrollRef.current;
    if (!el) return;

    if (scrollAnimFrame.current != null) {
      cancelAnimationFrame(scrollAnimFrame.current);
      scrollAnimFrame.current = null;
    }

    const distance = Math.max(el.clientWidth * 0.65, 120);
    const maxScroll = el.scrollWidth - el.clientWidth;
    const target = Math.max(
      0,
      Math.min(maxScroll, el.scrollLeft + direction * distance)
    );
    const start = el.scrollLeft;
    const delta = target - start;
    if (Math.abs(delta) < 1) return;

    const easeOutCubic = (t) => 1 - (1 - t) ** 3;
    const duration = Math.min(520, 320 + Math.abs(delta) * 0.45);
    const t0 = performance.now();

    const tick = (now) => {
      const raw = Math.min(1, (now - t0) / duration);
      el.scrollLeft = start + delta * easeOutCubic(raw);
      updateScrollEdges();
      if (raw < 1) {
        scrollAnimFrame.current = requestAnimationFrame(tick);
      } else {
        el.scrollLeft = target;
        scrollAnimFrame.current = null;
        updateScrollEdges();
      }
    };

    scrollAnimFrame.current = requestAnimationFrame(tick);
  };

  const handleChangeTemplate = (id) => {
    setTempData((prevstate) => ({
      ...prevstate,
      id: id,
    }));
  };

  const arrowBtn =
    "shrink-0 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 active:bg-slate-100";

  return (
    <div className="mt-5 flex w-full min-w-0 max-w-full flex-col gap-3 overflow-x-clip">
      <div>
        <p className="text-xs font-semibold text-slate-800 md:text-sm">
          Template
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500 md:text-xs break-words min-w-0">
          Click a style to change the layout preview.
        </p>
      </div>

      <div className="flex w-full min-w-0 max-w-full items-center gap-1.5">
        <button
          type="button"
          aria-label="Scroll templates left"
          className={`${arrowBtn} ${!scrollEdges.canScrollLeft ? "hidden" : ""}`}
          onClick={() => scrollCarousel(-1)}
        >
          <IoChevronBack className="h-5 w-5 shrink-0" aria-hidden />
        </button>

        <div
          ref={scrollRef}
          className="min-w-0 flex-1 basis-0 max-w-full overflow-x-auto overflow-y-hidden scroll-smooth touch-pan-x overscroll-x-contain pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex w-max max-w-none flex-nowrap gap-3">
            {imageArray.map((value) => {
              const isActive = tempData?.id === value.tempId;
              return (
                <button
                  key={value.tempId}
                  type="button"
                  onClick={() => handleChangeTemplate(value.tempId)}
                  className={[
                    "shrink-0 overflow-hidden rounded-xl border bg-white p-0 leading-none shadow-sm transition",
                    "focus:outline-none focus:ring-2 focus:ring-indigo-500/40",
                    isActive
                      ? "border-indigo-500 ring-2 ring-indigo-500/20"
                      : "border-slate-200 hover:border-slate-300 hover:bg-slate-50",
                  ].join(" ")}
                  aria-pressed={isActive}
                >
                  <img
                    src={value.imgSrc}
                    alt={`Template ${value.tempId}`}
                    className="block h-60 w-32 object-cover"
                    draggable={false}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          aria-label="Scroll templates right"
          className={`${arrowBtn} ${!scrollEdges.canScrollRight ? "hidden" : ""}`}
          onClick={() => scrollCarousel(1)}
        >
          <IoChevronForward className="h-5 w-5 shrink-0" aria-hidden />
        </button>
      </div>
    </div>
  );
}

export default TemplateSelector;
