'use client'

import React, { useRef, useState } from 'react'
import Image from 'next/image'
import Container from '@/components/layout/Container'
import styles from './JuniorIllustrationShowcase.module.css'

interface Illustration {
  src: string
  width: number
  height: number
  alt: string
}

interface Level {
  level: number
  pkg: string
  title: string
  description: string
  images: Illustration[]
}

const DIR = '/junior/illustrations'

const LEVELS: Level[] = [
  {
    level: 1,
    pkg: 'Sprout',
    title: 'Clean & character-focused',
    description:
      'Clean, vibrant, character-focused illustrations with simple backgrounds. Ideal for picture books and early readers.',
    images: [
      { src: `${DIR}/level-1-a.webp`, width: 1800, height: 1200, alt: 'A cat welcomes two winter-dressed cat friends at the front door' },
      { src: `${DIR}/level-1-b.webp`, width: 1800, height: 1200, alt: 'A family of cats cooking together in a cozy kitchen' },
      { src: `${DIR}/level-1-c.webp`, width: 1800, height: 1800, alt: 'A father hands his daughter a teddy bear in the living room' },
    ],
  },
  {
    level: 2,
    pkg: 'Bloom',
    title: 'Detailed scenes & richer backgrounds',
    description:
      'More detailed scene compositions with richer backgrounds, lighting, and expression that bring each page to life.',
    images: [
      { src: `${DIR}/level-2-a.webp`, width: 1800, height: 1800, alt: 'A grandmother serves pancakes to her grandchildren at the breakfast table' },
      { src: `${DIR}/level-2-b.webp`, width: 1391, height: 1800, alt: 'Bayou animals beneath a sleepy full moon on a night-time page with text' },
      { src: `${DIR}/level-2-c.webp`, width: 1800, height: 1800, alt: 'A surprised girl and her dog by a lily pond' },
    ],
  },
  {
    level: 3,
    pkg: 'Shine',
    title: 'Fully detailed, premium storytelling',
    description:
      'Fully detailed, multi-layered illustrations with premium visual storytelling, suited to high-end picture books and collectors’ editions.',
    images: [
      { src: `${DIR}/level-3-a.webp`, width: 1800, height: 900, alt: 'Children explore a horse stable in a wide two-page spread' },
      { src: `${DIR}/level-3-b.webp`, width: 1800, height: 1800, alt: 'Three caped superhero dogs racing down porch stairs' },
      { src: `${DIR}/level-3-c.webp`, width: 1800, height: 1165, alt: 'A girl in a wheelchair plays with her golden retriever on a sunny porch' },
    ],
  },
]

/** Sample artwork for each illustration level on the Author's Tranquility Junior page */
export default function JuniorIllustrationShowcase() {
  const [active, setActive] = useState(0)
  const [zoomed, setZoomed] = useState<Illustration | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const level = LEVELS[active]

  const open = (img: Illustration) => {
    setZoomed(img)
    dialogRef.current?.showModal()
  }
  const close = () => dialogRef.current?.close()

  return (
    <section className={styles.section} aria-labelledby="illustration-levels-heading">
      <Container>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Sample Artwork</span>
          <h2 id="illustration-levels-heading" className={styles.heading}>
            See the Illustration Levels
          </h2>
          <p className={styles.subheading}>
            Every package includes custom color illustrations. Compare the detail you get at each level.
          </p>
        </header>

        <div className={styles.tabs} role="tablist" aria-label="Illustration levels">
          {LEVELS.map((l, idx) => (
            <button
              key={l.level}
              type="button"
              role="tab"
              id={`illus-tab-${l.level}`}
              aria-selected={active === idx}
              aria-controls={`illus-panel-${l.level}`}
              className={[styles.tab, active === idx ? styles['tab--active'] : ''].filter(Boolean).join(' ')}
              onClick={() => setActive(idx)}
            >
              <span className={styles.tabLevel}>Level {l.level}</span>
              <span className={styles.tabPkg}>{l.pkg}<span className={styles.tabPkgSuffix}> Package</span></span>
            </button>
          ))}
        </div>

        <div
          className={styles.panel}
          role="tabpanel"
          id={`illus-panel-${level.level}`}
          aria-labelledby={`illus-tab-${level.level}`}
        >
          <div className={styles.levelInfo}>
            <h3 className={styles.levelTitle}>{level.title}</h3>
            <p className={styles.levelDesc}>{level.description}</p>
          </div>

          <ul className={styles.grid}>
            {level.images.map((img) => (
              <li key={img.src} className={styles.item}>
                <button
                  type="button"
                  className={styles.thumb}
                  onClick={() => open(img)}
                  aria-label={`View larger: ${img.alt}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(max-width: 768px) 92vw, 380px"
                    className={styles.thumbImg}
                  />
                  <span className={styles.zoomHint} aria-hidden="true">View larger</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-label={zoomed?.alt ?? 'Illustration'}
        onClick={(e) => { if (e.target === e.currentTarget) close() }}
        onClose={() => setZoomed(null)}
      >
        {zoomed && (
          <>
            <button type="button" className={styles.close} onClick={close} aria-label="Close">
              &times;
            </button>
            <Image
              src={zoomed.src}
              alt={zoomed.alt}
              width={zoomed.width}
              height={zoomed.height}
              sizes="92vw"
              className={styles.lightboxImg}
            />
          </>
        )}
      </dialog>
    </section>
  )
}
