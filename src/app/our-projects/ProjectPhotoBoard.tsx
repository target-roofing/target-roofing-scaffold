import Image from 'next/image'
import styles from './project-photo-board.module.css'

const photoPairs = [
  {
    initial: 'riverside-club.jpg',
    alternate: 'regatta.jpg',
    sizes: '(min-width: 768px) 60vw, 100vw',
    className: styles.lead,
  },
  {
    initial: 'willow-glen.jpg',
    alternate: 'rt-moore-warehouse.jpg',
    sizes: '(min-width: 768px) 40vw, 50vw',
    className: '',
  },
  {
    initial: 'market-place-commons.jpg',
    alternate: 'barron-collier-high-school.jpg',
    sizes: '(min-width: 768px) 40vw, 50vw',
    className: '',
  },
]

export default function ProjectPhotoBoard() {
  return (
    <div aria-hidden="true" className={styles.board}>
      {photoPairs.map(({ initial, alternate, sizes, className }) => (
        <div className={`${styles.tile} ${className}`} key={initial}>
          <Image
            src={`/images/portfolio/${initial}`}
            alt=""
            fill
            sizes={sizes}
            preload={className === styles.lead}
            className={styles.photo}
          />
          <Image
            src={`/images/portfolio/${alternate}`}
            alt=""
            fill
            sizes={sizes}
            loading="eager"
            fetchPriority="low"
            className={`${styles.photo} ${styles.alternate}`}
          />
        </div>
      ))}
    </div>
  )
}
