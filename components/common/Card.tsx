
import React from 'react';

// FIX: Extend React.HTMLAttributes<HTMLDivElement> to allow passing standard div props like onClick.
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '', ...props }) => {
  return (
    // FIX: Spread the rest of the props (...props) onto the div element.
    <div className={`bg-bg-light border border-bg-lighter rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-primary/20 hover:border-primary/40 ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;
