import { cn } from '@/lib/utils';

interface LsMascotProps {
  className?: string;
}

export function LsMascot({ className }: LsMascotProps) {
  return (
    <svg
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('ls-mascot-svg', className)}
      aria-hidden="true"
    >
      <path
        d="M18 72c2-10 10-16 26-16s24 6 26 16v8H18v-8Z"
        fill="hsl(var(--primary))"
        stroke="#0C5D57"
        strokeWidth="2"
      />
      <path
        d="M29 66c2-5 7-8 15-8s13 3 15 8v14H29V66Z"
        fill="#F7FBF8"
        stroke="#0C5D57"
        strokeWidth="2"
      />
      <path d="M40 64h8v16h-8z" fill="#D8EEE7" />
      <path
        d="M26 38c0-14 8-23 18-23s18 9 18 23v10c0 10-8 18-18 18S26 58 26 48V38Z"
        fill="#FFD4B4"
        stroke="#173F3D"
        strokeWidth="2"
      />
      <path
        d="M26 39c-2-9 1-19 8-24 3-2 7-3 11-3 11 0 18 8 18 20v7c-3-7-7-11-13-14-6 7-14 10-24 10Z"
        fill="#173F3D"
      />
      <path
        d="M24 42c0-4 2-7 5-8v15c-3-1-5-3-5-7ZM64 42c0-4-2-7-5-8v15c3-1 5-3 5-7Z"
        fill="#173F3D"
      />
      <path
        d="M18 27c1-11 11-19 25-19s24 8 25 19l-6 3H24l-6-3Z"
        fill="#F7FBF8"
        stroke="#0C5D57"
        strokeWidth="2"
      />
      <path
        d="M20 26c2-9 11-15 23-15s21 6 23 15H20Z"
        fill="#159B8D"
        stroke="#0C5D57"
        strokeWidth="2"
      />
      <path
        d="M16 27c8 3 16 4 27 4s20-1 29-4c-2 6-13 9-29 9S19 33 16 27Z"
        fill="#0C5D57"
        stroke="#0C5D57"
        strokeWidth="1.5"
      />
      <path
        d="M43 13c2-2 5-2 7 0l-1 3c-2-1-4-1-6 0l-1-3Z"
        fill="#F7FBF8"
      />
      <path
        d="M44 12c1 1 2 2 3 3 1-1 2-2 3-3"
        stroke="#159B8D"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M34 42c2-2 5-2 7 0M49 42c2-2 5-2 7 0"
        stroke="#173F3D"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="38" cy="46" rx="3" ry="4" fill="#173F3D" />
      <ellipse cx="52" cy="46" rx="3" ry="4" fill="#173F3D" />
      <circle cx="39" cy="45" r="1" fill="white" />
      <circle cx="53" cy="45" r="1" fill="white" />
      <path
        d="M42 55c2 2 5 2 7 0"
        stroke="#D77F70"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M31 52c2 1 3 1 5 0M54 52c2 1 3 1 5 0"
        stroke="#F1A994"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M22 68c-5 0-8 3-8 7 0 3 2 5 5 5 3 0 5-2 7-5l3-5-7-2Z"
        fill="#FFD4B4"
        stroke="#173F3D"
        strokeWidth="2"
      />
      <path
        d="M66 68c5 0 8 3 8 7 0 3-2 5-5 5-3 0-5-2-7-5l-3-5 7-2Z"
        fill="#FFD4B4"
        stroke="#173F3D"
        strokeWidth="2"
      />
      <path
        d="M29 70c3-2 6-3 11-3M59 70c-3-2-6-3-11-3"
        stroke="#159B8D"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
