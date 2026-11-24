import React from 'react';

/**
 * ShinyButton component
 * High-craft interactive button featuring sweeping light sheen,
 * radiant border glow, tactile spring feedback, and responsive Light/Dark theme styles.
 */
const ShinyButton = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary', // 'primary' | 'secondary' | 'emerald' | 'ghost'
  className = '',
  disabled = false,
  icon: Icon,
  ...props
}) => {
  let baseStyle = 'relative inline-flex items-center justify-center font-display font-semibold text-sm rounded-full transition-all duration-200 overflow-hidden group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FF5A1F] focus:ring-offset-white dark:focus:ring-offset-[#0F1015]';
  let variantStyle = '';

  if (variant === 'primary') {
    variantStyle = 'bg-[#FF5A1F] hover:bg-[#EA4B13] text-white shadow-[0_4px_16px_rgba(255,90,31,0.25)] hover:shadow-[0_8px_24px_rgba(255,90,31,0.35)] border border-[#FF7A45]/40';
  } else if (variant === 'secondary') {
    variantStyle = 'bg-white hover:bg-[#F5EFE6] text-[#141416] border border-[#EAE2D5] dark:bg-[#1C1E28] dark:text-[#F3F4F6] dark:hover:bg-[#232634] dark:border-[#2D3042] shadow-sm';
  } else if (variant === 'emerald') {
    variantStyle = 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md hover:shadow-lg hover:from-emerald-500 hover:to-teal-500 border border-emerald-400/30';
  } else if (variant === 'ghost') {
    variantStyle = 'bg-transparent text-slate-700 hover:text-slate-900 hover:bg-[#F5EFE6] dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5 border border-transparent';
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variantStyle} px-5 py-2.5 min-h-[44px] ${disabled ? 'opacity-50 cursor-not-allowed' : 'active:scale-[0.98] transform'} ${className}`}
      {...props}
    >
      {/* Light sweep sheen */}
      <span
        className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none"
        aria-hidden="true"
      />
      {Icon && <Icon className="w-4 h-4 mr-2 transition-transform group-hover:scale-110 flex-shrink-0" aria-hidden="true" />}
      <span className="relative z-10 flex items-center">{children}</span>
    </button>
  );
};

export default ShinyButton;
