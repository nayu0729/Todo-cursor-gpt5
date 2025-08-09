import React from 'react';
import cls from 'clsx';
import styles from './Chip.module.css';

type ChipProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
};

export const Chip: React.FC<ChipProps> = ({ selected = false, className, ...rest }) => {
  return <button className={cls(styles.chip, selected && styles.selected, className)} {...rest} />;
};

export default Chip;

