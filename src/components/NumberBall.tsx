interface NumberBallProps {
  number: number;
  variant: 'main' | 'powerball' | 'selected' | 'unselected';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const sizeClasses = {
  sm: 'w-9 h-9 text-sm',
  md: 'w-11 h-11 text-base',
  lg: 'w-13 h-13 text-lg',
};

const variantClasses = {
  main: 'bg-[#1a3a8c] text-white',
  powerball: 'bg-[#f5a623] text-white',
  selected: 'bg-[#1a3a8c] text-white',
  unselected: 'bg-white text-[#1a3a8c] border-2 border-gray-200',
};

export function NumberBall({ number, variant, size = 'md', onClick }: NumberBallProps) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full flex items-center justify-center font-bold cursor-pointer select-none transition-all duration-150 ${sizeClasses[size]} ${variantClasses[variant]}`}
    >
      {number}
    </button>
  );
}
