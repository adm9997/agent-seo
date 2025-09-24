import React from 'react';

interface ResponsiveWrapperProps {
  children: React.ReactNode;
  className?: string;
}

const ResponsiveWrapper: React.FC<ResponsiveWrapperProps> = ({ children, className = "" }) => {
  return (
    <div className={`
      w-full max-w-full overflow-x-hidden 
      px-4 sm:px-6 lg:px-8 
      mx-auto container-responsive
      ${className}
    `}>
      {children}
    </div>
  );
};

export default ResponsiveWrapper;