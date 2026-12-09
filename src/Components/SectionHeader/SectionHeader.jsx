import React from 'react';

/**
 * Consistent section heading: small eyebrow label, main heading and an
 * optional supporting paragraph.
 */
const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
  titleClassName = '',
  subtitleClassName = '',
  as: Heading = 'h2',
  id,
}) => {
  const centered = align === 'center';
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow && <p className={`eyebrow mb-4 ${centered ? 'justify-center' : ''}`}>{eyebrow}</p>}
      <Heading id={id} className={`heading-lg text-base-content ${titleClassName}`}>
        {title}
      </Heading>
      {subtitle && <p className={`lead mt-4 ${subtitleClassName}`}>{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;
