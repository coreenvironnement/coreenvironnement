import { getImageProps } from "next/image"

import { SITE_IMAGES } from "@/lib/media/site-images"
import { cn } from "@/lib/utils"

/** Dimensions « cible » pour l’optimiseur Next (ratio ≈ hero WebP export). */
const HERO_MOBILE_WIDTH = 750
const HERO_MOBILE_HEIGHT = 1000
const HERO_DESKTOP_WIDTH = 1920
const HERO_DESKTOP_HEIGHT = 1080

const HERO_MOBILE_SIZES = "(max-width: 767px) 100vw, 1px"
const HERO_DESKTOP_SIZES = "(min-width: 768px) 100vw"

type HeroBackdropImageProps = {
  alt: string
  isParticulier: boolean
}

/**
 * Fond hero : art direction via <picture> (Next 15).
 * Preload LCP via <link> (évite ReactDOM.preload en RSC, source de crash prod).
 */
export function HeroBackdropImage({ alt, isParticulier }: HeroBackdropImageProps) {
  const {
    props: { srcSet: desktopSrcSet, src: desktopSrc },
  } = getImageProps({
    alt: "",
    src: SITE_IMAGES.hero.desktop,
    width: HERO_DESKTOP_WIDTH,
    height: HERO_DESKTOP_HEIGHT,
    sizes: HERO_DESKTOP_SIZES,
    quality: 75,
  })

  const { props: mobileImgProps } = getImageProps({
    alt,
    src: SITE_IMAGES.hero.mobile,
    width: HERO_MOBILE_WIDTH,
    height: HERO_MOBILE_HEIGHT,
    sizes: HERO_MOBILE_SIZES,
    quality: 60,
  })

  return (
    <>
      <link
        rel="preload"
        as="image"
        href={mobileImgProps.src}
        imageSrcSet={mobileImgProps.srcSet}
        imageSizes={HERO_MOBILE_SIZES}
        fetchPriority="high"
        media="(max-width: 767px)"
      />
      <link
        rel="preload"
        as="image"
        href={desktopSrc}
        imageSrcSet={desktopSrcSet}
        imageSizes={HERO_DESKTOP_SIZES}
        fetchPriority="high"
        media="(min-width: 768px)"
      />
      <picture className="absolute inset-0 z-0 block h-full w-full">
        <source media="(min-width: 768px)" srcSet={desktopSrcSet} sizes={HERO_DESKTOP_SIZES} />
        <img
          {...mobileImgProps}
          alt={alt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className={cn(
            "h-full w-full object-cover",
            isParticulier
              ? "object-center md:object-[62%_center]"
              : "object-center md:object-[55%_center]"
          )}
        />
      </picture>
    </>
  )
}