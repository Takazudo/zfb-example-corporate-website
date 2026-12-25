import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section class={styles.section}>
      <p class={styles.eyebrow}>404</p>
      <h1 class={styles.heading}>Page not found</h1>
      <p class={styles.body}>
        That page does not exist. The link may be out of date, or the page may have moved.
      </p>
      <a class={styles.home} href="/">
        Back to the home page
      </a>
    </section>
  );
}
