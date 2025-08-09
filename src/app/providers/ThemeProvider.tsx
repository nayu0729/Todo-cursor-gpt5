import React from 'react';
import '../../styles/tokens.css';

export const ThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  return <>{children}</>;
};

export default ThemeProvider;

