import styles from './Display.module.css';

function Display({ value }) {
  return (
    <div className={styles.display}>
      <span className={styles.value}>{value}</span>
    </div>
  );
}

export default Display;
