import Image from 'next/image'
import styles from './project-photo-board.module.css'

const photoRows = [
  ['willow-glen.jpg', 'davis-village-before.jpg', 'fifth-avenue-south-after.jpg'],
  ['salvation-army-fowler-street.jpg', 'lake-kennedy-after.jpg', 'naples-parcel-c-before.jpg'],
]

export default function ProjectPhotoBoard() {
  return (
    <div aria-hidden="true" className={styles.board}>
      {photoRows.map(row => (
        <div className={styles.track} key={row[0]}>
          {row.map(file => (
            <div className={styles.tile} key={file}>
              <Image
                src={'/images/portfolio/' + file}
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 639px) 45vw, (max-width: 1023px) 40vw, 38vw"
                className={styles.photo}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
