'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import * as Icons from 'lucide-react';
import { ServiceItem, Locale } from '@/types';
import { translateText } from '@/i18n/dictionaries';
import { cn } from '@/lib/utils';
import { useReducedMotion } from './ReducedMotionHook';

export interface ServiceCard3DProps {
  service: ServiceItem;
  locale?: Locale;
  className?: string;
}

export const ServiceCard3D: React.FC<ServiceCard3DProps> = ({
  service,
  locale = 'en',
  className,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -8; // max tilt 8 degrees
    const rY = ((x - centerX) / centerX) * 8;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseEnter = () => {
    if (!reducedMotion) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const titleText = translateText(service.title, locale);
  const descText = translateText(service.shortDescription, locale);
  const badgeText = service.badge ? translateText(service.badge, locale) : null;
  const ctaText = translateText(service.ctaText, locale);

  // Map service slug to vehicle/service image
  const SERVICE_IMAGES: Record<string, string> = {
    ride: '/images/swat-ride-vehicle.jpg',
    'city-to-city': '/images/swat-ride-vehicle.jpg',
    food: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
    cargo: '/images/swat-cargo-truck.jpg',
    'student-ride': '/images/swat-student-van.jpg',
    hotels: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
    tours: '/images/swat-4x4-jeep.jpg',
  };
  const serviceImage = SERVICE_IMAGES[service.slug] || '/images/swat-ride-vehicle.jpg';

  // Dynamically resolve icon from Lucide
  const IconComponent = (Icons as any)[service.iconName] || Icons.Car;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
      }}
      className={cn('group relative block w-full h-full', className)}
    >
      <div
        style={{
          transform: isHovered
            ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(12px)`
            : 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
          transition: isHovered ? 'none' : 'all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}
        className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-mountain-800/95 via-mountain-900 to-mountain-950 shadow-[0_18px_55px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-swat-400/50 hover:shadow-[0_24px_70px_rgba(16,185,129,0.16)]"
      >
        {/* Top Vehicle / Service Image Banner */}
        <div className="relative h-48 overflow-hidden bg-mountain-800 sm:h-52">
          <img
            src={serviceImage}
            alt={titleText}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-mountain-900 via-mountain-900/40 to-transparent" />

          {/* Top Bar: Icon & Optional Badge */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-mountain-950/90 text-swat-300 shadow-sm transition-transform duration-300 group-hover:scale-105"
            >
              <IconComponent className="w-5 h-5" />
            </div>
            {badgeText && (
              <span
                className="rounded-full border border-swat-400/40 bg-mountain-950/85 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-swat-300 backdrop-blur-md"
              >
                {badgeText}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            {/* Title & Description */}
            <h3 className="mb-3 text-xl font-extrabold tracking-tight text-white transition-colors group-hover:text-swat-300 sm:text-2xl">
              {titleText}
            </h3>
            <p className="mb-6 text-sm leading-6 text-mountain-300 sm:text-[0.95rem]">
              {descText}
            </p>
          </div>

          {/* Bottom CTA Links */}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <Link
              href={`/${service.slug}`}
              className="inline-flex items-center text-sm font-semibold text-swat-400 hover:text-swat-300 transition-colors group/link"
            >
              <span>Explore {titleText}</span>
              <Icons.ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover/link:translate-x-1" />
            </Link>
            <Link
              href={service.ctaLink}
              className="swat-focus-ring rounded-lg border border-swat-400/40 bg-swat-500/10 px-3 py-2 text-xs font-semibold text-swat-300 transition-colors hover:bg-swat-500/20"
            >
              {ctaText}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
