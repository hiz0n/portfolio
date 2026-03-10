import HashtagField from './hashtagField/HashtagField'
import AboutBody from './aboutBody/AboutBody'
import styles from './About.module.scss'

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.inner}>
        <HashtagField />
        <AboutBody />
      </div>
    </section>
  )
}
