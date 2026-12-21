"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import type { SwiperOptions } from "swiper/types";

interface Props<T> {
  items: readonly T[];
  render: (item: T) => React.ReactNode;
  keyOf: (item: T) => string;
  desktopCols: 2 | 3;
  swiperProps?: SwiperOptions;
  className?: string;
}

/**
 * Renders a Swiper on mobile and a CSS grid on >=sm.
 * Replaces the duplicated `sm:hidden` + `hidden sm:grid` pattern in
 * Pricing and WhoWeServe.
 */
export function ResponsiveCarousel<T>({
  items,
  render,
  keyOf,
  desktopCols,
  swiperProps,
  className = "",
}: Props<T>) {
  const gridCols = desktopCols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  return (
    <div className={className}>
      <div className="sm:hidden">
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={16}
          slidesPerView={1.08}
          style={
            {
              "--swiper-pagination-color": "rgb(var(--accent))",
            } as React.CSSProperties
          }
          className="!pb-10"
          {...swiperProps}
        >
          {items.map((item) => (
            <SwiperSlide key={keyOf(item)}>{render(item)}</SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className={`hidden sm:grid ${gridCols} gap-6`}>
        {items.map((item) => (
          <div key={keyOf(item)}>{render(item)}</div>
        ))}
      </div>
    </div>
  );
}
