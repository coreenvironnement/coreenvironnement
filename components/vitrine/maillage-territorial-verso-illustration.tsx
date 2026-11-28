import Image from "next/image"

const DEFAULT_SRC = "/pourquoi-core/ile-de-france-proximite.webp"
const IMAGE_WIDTH = 640
const IMAGE_HEIGHT = 400

const ILLUSTRATION_SIZES =
  "(max-width: 639px) min(100vw - 3.5rem, 18.75rem), (max-width: 1023px) min(50vw - 2rem, 20rem), 280px"

export function MaillageTerritorialVersoIllustration({
  src = DEFAULT_SRC,
  alt,
  overlay,
  className = "",
}: {
  src?: string
  alt: string
  overlay?: string
  className?: string
}) {
  return (
    <figure
      className={`service-flip-verso-maillage-illustration ${className}`.trim()}
    >
      <div className="service-flip-verso-maillage-illustration__media">
        <Image
          src={src}
          alt={alt}
          width={IMAGE_WIDTH}
          height={IMAGE_HEIGHT}
          loading="lazy"
          sizes={ILLUSTRATION_SIZES}
          className="service-flip-verso-maillage-illustration__img"
        />
        {overlay ? (
          <span className="service-flip-verso-maillage-illustration__overlay">
            {overlay}
          </span>
        ) : null}
      </div>
    </figure>
  )
}