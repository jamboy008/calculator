import styles from './Header.module.css';

function Header() {
  return (
    <div className={styles.header}>
      <span className={styles.logo}>calc</span>

      <div className={styles.themeBlock}>
        <span className={styles.themeLabel}>theme</span>
        <div className={styles.numbers}>
          <span>1</span>
          <span>2</span>
          <span>3</span>
        </div>
        <div className={styles.toggle}>
          <span className={styles.toggleDot} />
        </div>
      </div>
    </div>
  );
}

export default Header;
