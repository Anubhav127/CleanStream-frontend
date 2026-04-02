const colorMap = {
  violet: 'bg-accent/20 text-accent-light',
  cyan: 'bg-cyan/20 text-cyan-light',
  green: 'bg-status-approved/20 text-status-approved',
  red: 'bg-status-rejected/20 text-status-rejected',
  yellow: 'bg-status-pending/20 text-status-pending',
  orange: 'bg-status-flagged/20 text-status-flagged',
};

export default function Avatar({ username, size = 'md', color, className = '' }) {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-20 h-20 text-2xl',
  };

  // Deterministic color from username
  const getColor = (name) => {
    if (color) return colorMap[color] || colorMap.violet;
    const colors = Object.values(colorMap);
    const index = (name || '').split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    return colors[index % colors.length];
  };

  const initials = (username || '?')
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div
      className={`${sizes[size]} ${getColor(username)} rounded-full flex items-center justify-center font-bold select-none shrink-0 ${className}`}
    >
      {initials}
    </div>
  );
}
