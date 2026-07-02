import styles from './Button.module.css';

// variant: 'default' (raqamlar va amallar) | 'secondary' (DEL, RESET) | 'equals' (=)
// wide: true bo'lsa RESET tugmasi kabi kengroq bo'ladi (227x64)
function Button({ label, onClick, variant = 'default', wide = false }) {
  const variantClass = {
    default: styles.default,
    secondary: styles.secondary,
    equals: styles.equals,
  }[variant];

  return (
    <button
      type="button"
      className={`${styles.button} ${variantClass} ${wide ? styles.wide : ''}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default Button;
