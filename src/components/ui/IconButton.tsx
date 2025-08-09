import React from 'react';
import styles from './IconButton.module.css';

type IconButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  'aria-label': string;
};

export const IconButton: React.FC<IconButtonProps> = ({ children, ...rest }) => {
  return (
    <button className={styles.iconButton} {...rest}>
      {children}
    </button>
  );
};

export default IconButton;

