import styles from '../MyInput/MyInput.module.css';

export default function MyInput({
    label,
    error,
    disabled = false,
    ...props
}) {
    return (
    <div className={styles.wrapper}>
        {label && <label className={styles.label}>{label}</label>}

        <input
        className={`${styles.input} ${error ? styles.error : ''}`}
        disabled={disabled}
        {...props}
        />

        {error && <p className={styles.errorMessage}>{error}</p>}
    </div>
    );
}