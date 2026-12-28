'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Pause, Play } from 'lucide-react'
import styles from './project-photo-board.module.css'

const photoRows = [
  [
    { file: 'willow-glen.jpg', label: 'Willow Glen', alt: 'Aerial view of tile roofs at Willow Glen in Port Charlotte' },
    { file: 'davis-village-before.jpg', label: 'Davis Village', alt: 'Roofing crew lifting materials onto the roof at Davis Village in Naples' },
    { file: 'fifth-avenue-south-after.jpg', label: '531 Fifth Avenue South', alt: 'New white flat roof in downtown Naples' },
  ],
  [
    { file: 'salvation-army-fowler-street.jpg', label: 'Salvation Army', alt: 'Aerial view of the new roof at the Salvation Army on Fowler Street in Fort Myers' },
    { file: 'lake-kennedy-after.jpg', label: 'Lake Kennedy Recreation Center', alt: 'Completed covered entrance at Lake Kennedy Recreation Center in Cape Coral' },
    { file: 'naples-parcel-c-before.jpg', label: 'Parcel C', alt: 'The metal roof deck at Parcel C in Naples before the roof covering was installed' },
  ],
]

export default function ProjectPhotoBoard() {
  const [paused, setPaused] = useState(false)

  return (
    <div role="group" aria-label="Project photo collage" className={styles.board} data-paused={paused}>
      <div className={styles.rows}>
        {photoRows.map((row, rowIndex) => (
          <div className={styles.track} key={row[0].file}>
            {[false, true].map(duplicate => (
              <div className={styles.tiles} aria-hidden={duplicate || undefined} key={String(duplicate)}>
                {row.map((photo, index) => (
                  <figure className={styles.tile} key={photo.file}>
                    <Image
                      src={'/images/portfolio/' + photo.file}
                      alt={duplicate ? '' : photo.alt}
                      fill
                      loading={!duplicate && rowIndex === 0 && index === 0 ? 'eager' : undefined}
                      sizes="(min-width: 1370px) 240px, (min-width: 1024px) 18vw, (min-width: 640px) 28vw, 48vw"
                      className={styles.photo}
                    />
                    <figcaption className={styles.caption}>{photo.label}</figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        className={styles.motionButton}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        {paused ? 'Play collage' : 'Pause collage'}
      </button>
    </div>
  )
}
