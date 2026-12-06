import React from 'react';

export function MosqueSilhouette({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left minaret */}
      <path
        d="M52 120V56L56 42L60 56V120H52Z"
        fill="currentColor"
      />
      <circle cx="56" cy="39" r="2.2" fill="currentColor" />
      {/* Left small dome */}
      <path
        d="M72 120V82C72 70 84 62 94 62C104 62 116 70 116 82V120H72Z"
        fill="currentColor"
      />
      {/* Central grand dome */}
      <path
        d="M114 120V68C114 44 136 26 160 20C184 26 206 44 206 68V120H114Z"
        fill="currentColor"
      />
      {/* Central finial & crescent */}
      <rect x="158.8" y="8" width="2.4" height="14" fill="currentColor" />
      <path
        d="M161.5 6C158.8 6 156.8 8 156.8 10.5C156.8 13 158.8 15 161.5 15C159.9 14.3 159 12.6 159 10.5C159 8.4 159.9 6.7 161.5 6Z"
        fill="currentColor"
      />
      {/* Right small dome */}
      <path
        d="M204 120V82C204 70 216 62 226 62C236 62 248 70 248 82V120H204Z"
        fill="currentColor"
      />
      {/* Right minaret */}
      <path
        d="M260 120V56L264 42L268 56V120H260Z"
        fill="currentColor"
      />
      <circle cx="264" cy="39" r="2.2" fill="currentColor" />
      {/* Base arch cutouts */}
      <path
        d="M148 120V96C148 89.4 153.4 84 160 84C166.6 84 172 89.4 172 96V120H148Z"
        fill="#0F734F"
        fillOpacity="0.35"
      />
    </svg>
  );
}

export function MosqueDomeIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3v2" />
      <path d="M5 14c0-4.2 3-7.5 7-9 4 1.5 7 4.8 7 9" />
      <path d="M4 14h16" />
      <path d="M5 14v6h14v-6" />
      <path d="M10 20v-3.5a2 2 0 0 1 4 0V20" />
    </svg>
  );
}
