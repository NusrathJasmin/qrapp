import React, { useContext, useState, useRef, useEffect, useCallback } from "react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import BusinessCard from "../../assets/images/svg/QR/BusinessCard.svg";
import ProductCard from "../../assets/images/svg/QR/ProductCard.svg";
import Pdf from "../../assets/images/svg/QR/pdf-document-svgrepo-com.svg";
import PdfGallery from "../../assets/images/svg/QR/file-plus-alt-svgrepo-com.svg"
import Url from "../../assets/images/svg/QR/Url.svg";
import { QRContext } from "../../Context/QRContext";
import BookOnlineIcon from "../../assets/images/svg/QR/ticket-alt-svgrepo-com.svg"
import EventIcon from "../../assets/images/svg/event-svgrepo-com.svg";
import CouponIcon from "../../assets/images/svg/coupon-pass-ticket-voucher-svgrepo-com.svg";
import ProductIcon from "../../assets/images/svg/QR/product-svgrepo-com.svg";
import SmartQrIcon from "../../assets/images/svg/QR/qr-scanner-svgrepo-com.svg";
import SmartFeedbackIcon from "../../assets/images/svg/QR/user-edit-svgrepo-com.svg";

function QRTypeSelection() {
  const { QRType, setQRType } = useContext(QRContext);

  const [clicked, setClicked] = useState(QRType);
  const scrollRef = useRef(null);
  const scrollAnimFrame = useRef(null);
  const [scrollEdges, setScrollEdges] = useState({
    canScrollLeft: false,
    canScrollRight: false,
  });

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

  const handleSelect = (type) => {
    setQRType(type);
    setClicked(type);
  };

  const btnBase =
    "inline-flex items-center justify-center gap-2 px-3 md:px-4 py-1.5 min-h-[2.25rem] rounded-full border text-[11px] md:text-xs font-medium transition-all whitespace-nowrap";

  const arrowBtn =
    "shrink-0 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 active:bg-slate-100";

  return (
    <div className="w-full min-w-0 max-w-full overflow-x-clip px-4 pt-4 pb-5 md:px-7 md:pt-7 md:pb-6 flex flex-col gap-3 bg-[rgba(250,248,255,0.95)] border-b border-slate-200/80">
      <div className="flex flex-col gap-1 shrink-0">
        <h2 className="text-sm md:text-base font-semibold text-slate-900 tracking-tight">
          Choose QR type
        </h2>
        <p className="text-[10px] md:text-xs text-slate-500 break-words min-w-0">
          Switch between URL, digital card, WiFi, PDF, etc. in one place.
        </p>
      </div>
      <div className="flex w-full min-w-0 max-w-full items-center gap-1.5">
        <button
          type="button"
          aria-label="Scroll QR types left"
          className={`${arrowBtn} ${!scrollEdges.canScrollLeft ? "hidden" : ""}`}
          onClick={() => scrollCarousel(-1)}
        >
          <IoChevronBack className="h-5 w-5 shrink-0" aria-hidden />
        </button>
        {/* Outer div is the scrollport (flex-1 + min-w-0); inner ul is w-max so width is content-sized and scrolls inside the clamped parent */}
        <div
          ref={scrollRef}
          className="min-w-0 flex-1 basis-0 max-w-full overflow-x-auto overflow-y-hidden scroll-smooth touch-pan-x overscroll-x-contain [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex w-max max-w-none flex-nowrap items-center gap-3 md:gap-4 list-none m-0 p-0 text-slate-500 ml-0 lg:ml-auto">
        
       
        <li className="flex shrink-0 items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "URL"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("URL")}
          >
            <img src={Url} className="w-4 md:w-5 shrink-0" alt="URL" />
            <span>URL</span>
          </button>
        </li>
        <li className="flex shrink-0 items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "Smart QR"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("Smart QR")}
          >
            <img
              src={SmartQrIcon}
              className="w-4 md:w-5 shrink-0"
              alt="Smart QR"
            />
            <span className="hidden sm:inline">Smart QR</span>
            <span className="sm:hidden">Smart</span>
          </button>
        </li>
        <li className="flex shrink-0 items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "Digital Business Card"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("Digital Business Card")}
          >
            <img
              src={BusinessCard}
              className="w-4 md:w-5 shrink-0"
              alt="Digital Business Cards"
            />
            <span className="hidden sm:inline">Digital Business Cards</span>
            <span className="sm:hidden">Business</span>
          </button>
        </li>
        <li className="flex shrink-0 items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "WiFi"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("WiFi")}
          >
            <img
              src={ProductCard}
              className="w-4 md:w-5 shrink-0"
              alt="WiFi"
            />
            <span>WiFi</span>
          </button>
        </li>
        <li className="flex shrink-0 items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "PDF"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("PDF")}
          >
            <img
              src={Pdf}
              className="w-4 md:w-5 shrink-0"
              alt="PDF"
            />
            <span>PDF</span>
          </button>
        </li>
        <li className="flex shrink-0 items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "PDF Gallery"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("PDF Gallery")}
          >
            <img
              src={PdfGallery}
              className="w-4 md:w-5 shrink-0"
              alt="PDF Gallery"
            />
            <span className="hidden sm:inline">PDF Gallery</span>
            <span className="sm:hidden">Gallery</span>
          </button>
        </li>
        <li className="flex shrink-0 items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "Event Ticket"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("Event Ticket")}
          >
            <img
              src={BookOnlineIcon}
              className="w-4 md:w-5 shrink-0"
              alt="Event Ticket"
            />
            <span className="hidden sm:inline">Event Ticket</span>
            <span className="sm:hidden">Event</span>
          </button>
        </li>
        <li className="flex shrink-0 items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "Event"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("Event")}
          >
            <img
                src={EventIcon}
              className="w-4 md:w-5 shrink-0"
              alt="Event"
            />
            <span className="hidden sm:inline">Event</span>
            <span className="sm:hidden">Event</span>
          </button>
        </li>
        <li className="flex shrink-0 items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "Coupon"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("Coupon")}
          >
            <img
              src={CouponIcon}
              className="w-4 md:w-5 shrink-0"
              alt="Coupon"
            />
            <span className="hidden sm:inline">Coupon</span>
            <span className="sm:hidden">Coupon</span>
          </button>
        </li>
        <li className="flex shrink-0 items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "Product"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("Product")}
          >
            <img
              src={ProductIcon}
              className="w-4 md:w-5 shrink-0"
              alt="Product"
            />
            <span className="hidden sm:inline">Product</span>
            <span className="sm:hidden">Product</span>
          </button>
        </li>
        <li className="flex shrink-0 items-center">
          <button
            type="button"
            className={`${btnBase} ${
              clicked === "Smart Feedback"
                ? "bg-violet-500 text-white border-violet-500 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            onClick={() => handleSelect("Smart Feedback")}
          >
            <img
              src={SmartFeedbackIcon}
              className="w-4 md:w-5 shrink-0"
              alt="Smart Feedback"
            />
            <span className="hidden sm:inline">Smart Feedback</span>
            <span className="sm:hidden">Feedback</span>
          </button>
        </li>
          </ul>
        </div>
        <button
          type="button"
          aria-label="Scroll QR types right"
          className={`${arrowBtn} ${!scrollEdges.canScrollRight ? "hidden" : ""}`}
          onClick={() => scrollCarousel(1)}
        >
          <IoChevronForward className="h-5 w-5 shrink-0" aria-hidden />
        </button>
      </div>
    </div>
  );
}

export default QRTypeSelection;
