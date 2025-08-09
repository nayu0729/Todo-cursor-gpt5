import React from 'react';
import styles from './TextField.module.css';

type TextFieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  error?: string | null;
};

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  ({ error, className, ...rest }, ref) => {
    return (
      <div className={styles.wrapper}>
        <input ref={ref} className={styles.input} {...rest} />
        {error && <div className={styles.error}>{error}</div>}
      </div>
    );
  }
);
TextField.displayName = 'TextField';

export default TextField;

