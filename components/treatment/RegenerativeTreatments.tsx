import Image from "next/image";
import ui from "@/components/shared/ui.module.css";
import type { RegenerativeTreatmentsData } from "@/data/treatments/gender-reassignment";
import styles from "./RegenerativeTreatments.module.css";

export default function RegenerativeTreatments({ data }: { data: RegenerativeTreatmentsData }) {
  return (
    <section id="regenerative" aria-labelledby="regenerative-title" className={`${ui.section} ${styles.section}`}>
      <div className={ui.container}>
        <div className={styles.heading}>
          <h2 id="regenerative-title" className={ui.title}>{data.title}</h2>
        </div>

        <div className={styles.cards}>
          {data.cards.map((card) => (
            <article key={card.title} className={`${styles.card} ${styles[card.tone]}`}>
              <div className={styles.media}>
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  sizes="(min-width: 1320px) 740px, (min-width: 1024px) 56vw, 100vw"
                  className={styles.photo}
                />
                <h3 className={styles.cardTitle}>{card.title}</h3>
              </div>

              <div className={styles.body}>
                {card.description && <p className={styles.description}>{card.description}</p>}
                <ul role="list" className={styles.treatments}>
                  {card.treatments.map((treatment) => (
                    <li key={treatment} className={styles.treatment}>
                      <span>{treatment}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
