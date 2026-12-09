import React from 'react';

const SkillCard = ({
  icon,
  title,
  tag,
  className = '',
  iconContainerClassName = '',
  ...props
}) => {
  return (
    <div
      className={`card-surface card-surface-hover group flex flex-col items-center justify-center px-2.5 py-4 text-center ${className}`}
      {...props}
    >
      <div className={`mb-2 rounded-xl bg-primary/10 p-2 text-primary ${iconContainerClassName}`} aria-hidden="true">
        {icon}
      </div>
      <h3 className="text-xs font-semibold leading-tight text-base-content sm:text-sm">
        {title}
      </h3>
      {tag && (
        <span className="mt-1 text-[10px] font-medium leading-tight text-base-content/60 sm:text-[11px]">
          {tag}
        </span>
      )}
    </div>
  );
};

export default SkillCard;
