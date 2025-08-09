import React from 'react';
import styles from './Checkbox.module.css';

type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>;

export const Checkbox: React.FC<CheckboxProps> = ({ className, ...rest }) => {
  return <input type="checkbox" className={styles.checkbox} {...rest} />;
};

export default Checkbox;

