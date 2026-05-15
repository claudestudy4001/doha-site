interface BadgeProps {
  label: string
  color?: string
  icon?: string
  className?: string
}

export const Badge = ({
  label,
  color = '#C084FC',
  icon,
  className = '',
}: BadgeProps) => {
  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 hover:scale-110 ${className}`}
      style={{
        backgroundColor: `${color}15`,
        color: color,
        borderColor: color,
        border: `1px solid ${color}40`,
      }}
    >
      {icon && <span>{icon}</span>}
      <span>{label}</span>
    </div>
  );
};
