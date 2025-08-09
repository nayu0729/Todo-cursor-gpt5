import React from 'react';
import cls from 'clsx';
import styles from './Button.module.css';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost';
  size?: 'sm' | 'md';
};

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', size = 'md', className, ...rest }) => {
  return <button className={cls(styles.button, styles[variant], styles[size], className)} {...rest} />;
};

export default Button;

