import Image from 'next/image'
import styles from './project-photo-board.module.css'

const photoRows = [
  ['willow-glen.jpg', 'regatta.jpg', 'market-place-commons.jpg', 'barron-collier-high-school.jpg'],
  ['riverside-club.jpg', 'rt-moore-warehouse.jpg', 'st-ann-s-elementary.jpg', 'big-arts-performing-arts-theater.jpg'],
]

export default function ProjectPhotoBoard() {
  return (
    <div aria-hidden="true" className={styles.board}>
      {photoRows.map(row => (
        <div className={styles.track} key={row[0]}>
          {[...row, ...row.slice(0, 3)].map((file, index) => (
            <div className={styles.tile} key={file + index}>
              <Image
                src={'/images/portfolio/' + file}
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 639px) 50vw, 33vw"
                className={styles.photo}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
