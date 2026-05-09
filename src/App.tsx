import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowUpRight, ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import bowlImage from './assets/brand/realistic-mango-bowl.png'
import giftBundleImage from './assets/brand/realistic-gift-bundle.png'
import slicesImage from './assets/brand/realistic-mango-slices.png'
import pack1kgImage from './assets/brand/realistic-pack-1kg.png'
import pack250Image from './assets/brand/realistic-pack-250g.png'
import logoImage from './assets/brand/time-fruits-logo.png'
import './App.css'

const facebookUrl = 'https://www.facebook.com/Timefruits9'

const packshots = [
  {
    alt: 'Time Fruits 250g soft dried mango pack',
    image: pack250Image,
    className: 'pack-main',
    path: ['0vw', '-8vw', '8vw', '66vw', '66vw', '-66vw', '-14vw', '0vw'],
    y: [0, -30, 20, -8, -8, 14, -24, 0],
    rotate: [-2, 4, -3, 8, 8, -8, 3, -2],
    delay: 0,
  },
  {
    alt: 'Time Fruits 1kg dried mango clear bag',
    image: pack1kgImage,
    className: 'pack-large',
    path: ['0vw', '10vw', '-8vw', '-66vw', '-66vw', '66vw', '14vw', '0vw'],
    y: [0, 24, -26, 12, 12, -10, 18, 0],
    rotate: [2, -5, 3, -8, -8, 7, -4, 2],
    delay: -3,
  },
  {
    alt: 'Dried mango slices',
    image: slicesImage,
    className: 'pack-slices',
    path: ['0vw', '-12vw', '8vw', '58vw', '58vw', '-58vw', '-8vw', '0vw'],
    y: [18, -18, 18, 0, 0, 12, -12, 18],
    rotate: [-4, 6, -3, 5, 5, -6, 4, -4],
    delay: -6,
  },
]

const products = [
  { name: '250g Pack', note: 'Retail', image: pack250Image, tone: 'sun' },
  { name: '1kg Bag', note: 'Wholesale', image: pack1kgImage, tone: 'sky' },
  { name: 'Mango Bowl', note: 'Soft Bite', image: bowlImage, tone: 'leaf' },
  { name: 'Golden Slice', note: 'Kaew Khamin', image: slicesImage, tone: 'cream' },
  { name: 'Gift Pack', note: 'Premium', image: giftBundleImage, tone: 'peach' },
]

function BrandLogo() {
  return (
    <img
      className="brand-logo"
      src={logoImage}
      alt="Time Fruits มะม่วงอบแห้งนายน้อย"
    />
  )
}

function ProductImage({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  return <img className={`product-image ${className ?? ''}`} src={src} alt={alt} />
}

function PackshotShowcase() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="packshot" className="packshot-section">
      <div className="packshot-stage">
        <div className="stage-soft-ring" />
        {packshots.map((pack, index) => (
          <motion.div
            key={pack.alt}
            className={`stage-product ${pack.className}`}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            animate={
              reduceMotion
                ? {}
                : {
                    x: pack.path,
                    y: pack.y,
                    rotate: pack.rotate,
                    scale: [1, 1.06, 0.96, 0.82, 0.82, 0.82, 1.03, 1],
                    opacity: [1, 1, 1, 0, 0, 0, 1, 1],
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0.85, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }
                : {
                    duration: 8.6,
                    delay: pack.delay,
                    repeat: Infinity,
                    repeatDelay: 0.45,
                    ease: 'easeInOut',
                    times: [0, 0.18, 0.38, 0.52, 0.58, 0.66, 0.84, 1],
                  }
            }
          >
            <ProductImage src={pack.image} alt={pack.alt} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function ProductCard({
  name,
  note,
  image,
  tone,
  index,
}: {
  name: string
  note: string
  image: string
  tone: string
  index: number
}) {
  return (
    <motion.div
      className={`product-card ${tone}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -10, rotate: index % 2 ? -0.8 : 0.8 }}
    >
      <div className="card-glow" />
      <ProductImage src={image} alt={`${name} ${note}`} className="card-product-image" />
      <div className="card-copy">
        <span>{note}</span>
        <strong>{name}</strong>
      </div>
    </motion.div>
  )
}

function ProductCarousel() {
  const reduceMotion = useReducedMotion()
  const [isHovering, setIsHovering] = useState(false)
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'center',
    containScroll: 'trimSnaps',
    loop: true,
    dragFree: false,
  })

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  useEffect(() => {
    if (!emblaApi || reduceMotion) return undefined

    const interval = window.setInterval(() => {
      if (!isHovering) emblaApi.scrollPrev()
    }, 2300)

    return () => window.clearInterval(interval)
  }, [emblaApi, isHovering, reduceMotion])

  return (
    <section id="carousel" className="carousel-section">
      <motion.div
        className="section-kicker"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.7 }}
      >
        <span>Product Vibe</span>
      </motion.div>

      <div
        className="carousel-wrap"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onFocus={() => setIsHovering(true)}
        onBlur={() => setIsHovering(false)}
      >
        <div className="embla" ref={emblaRef}>
          <div className="embla-container">
            {products.map((product, index) => (
              <div className="embla-slide" key={product.name}>
                <ProductCard {...product} index={index} />
              </div>
            ))}
          </div>
        </div>

        <div className="carousel-controls">
          <button type="button" onClick={scrollPrev} aria-label="Previous product">
            <ChevronLeft size={20} />
          </button>
          <a href={facebookUrl} target="_blank" rel="noreferrer">
            Facebook <ArrowUpRight size={15} />
          </a>
          <button type="button" onClick={scrollNext} aria-label="Next product">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}

function App() {
  const reduceMotion = useReducedMotion()

  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />

      <nav className="nav">
        <a href="#top" className="brand-mark" aria-label="Time Fruits home">
          <BrandLogo />
        </a>
        <div className="nav-links">
          <a href="#top">Home</a>
          <a href="#product">Product</a>
          <a href="#packshot">Pack Shot</a>
          <a href="#carousel">Carousel</a>
        </div>
        <div className="nav-spacer" aria-hidden="true" />
      </nav>

      <section id="top" className="hero-section">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow">Kaew Khamin Dried Mango</p>
          <h1>TIME FRUIT</h1>
          <p className="thai-line">มะม่วงอบแห้งนายน้อย</p>
          <div className="hero-actions">
            <a className="primary-cta" href={facebookUrl} target="_blank" rel="noreferrer">
              Order <ShoppingCart size={17} strokeWidth={2} />
            </a>
            <a className="facebook-cta" href={facebookUrl} target="_blank" rel="noreferrer">
              <span>f</span>
              Facebook
              <ArrowUpRight size={15} strokeWidth={1.8} />
            </a>
          </div>
        </motion.div>

        <motion.div
          id="product"
          className="hero-art"
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="hero-product hero-pack"
            animate={reduceMotion ? {} : { y: [0, -18, 6, -10, 0], rotate: [-2, 2.2, -1, 1.4, -2] }}
            transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.03, rotate: 0 }}
          >
            <ProductImage src={pack250Image} alt="Time Fruits 250g soft dried mango pack" />
          </motion.div>
          <motion.div
            className="hero-product hero-bowl"
            animate={reduceMotion ? {} : { y: [0, 14, -4, 10, 0], rotate: [2, -1.8, 1, -1, 2] }}
            transition={{ duration: 7.4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.04, rotate: 0 }}
          >
            <ProductImage src={bowlImage} alt="Dried mango bowl" />
          </motion.div>
          <motion.div
            className="hero-product hero-slices"
            animate={reduceMotion ? {} : { y: [0, -16, 8, -6, 0], x: [0, 16, -8, 10, 0], rotate: [-4, 2, -1, 4, -4] }}
            transition={{ duration: 7.8, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.05 }}
          >
            <ProductImage src={slicesImage} alt="Golden dried mango slices" />
          </motion.div>
          <div className="hero-shadow" />
        </motion.div>
      </section>

      <PackshotShowcase />
      <ProductCarousel />
    </main>
  )
}

export default App
