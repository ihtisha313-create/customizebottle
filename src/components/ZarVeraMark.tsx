// Native vector logo, with no raster images, external assets or embedded data URLs.
export default function ZarVeraMark({ id, className, size = 48 }: { id: string; className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 120 126" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id + "-base"} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#67D5FA"/><stop offset=".45" stopColor="#168FE8"/><stop offset="1" stopColor="#1745BA"/></linearGradient>
        <linearGradient id={id + "-light"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#C3F7FF"/><stop offset="1" stopColor="#31B8F1"/></linearGradient>
        <linearGradient id={id + "-highlight"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#D8FAFF"/><stop offset="1" stopColor="#7DD3FC"/></linearGradient>
      </defs>
      <path d="M63 4C38 24 13 48 10 73C6 99 23 117 49 120C78 124 101 107 105 81C108 64 101 49 92 38C98 59 90 71 77 77C66 82 53 85 44 97C48 82 63 76 74 69C89 60 88 46 79 32C71 20 65 13 63 4Z" fill={`url(#${id}-base)`} />
      <path d="M63 4C42 28 20 51 18 75C16 95 28 108 44 114C28 101 27 87 34 75C42 61 64 61 70 48C75 36 60 25 63 4Z" fill={`url(#${id}-light)`} />
      <path d="M60 13C50 30 48 45 59 57C62 60 66 61 69 57C58 56 51 38 60 13Z" fill={`url(#${id}-highlight)`} />
      <path d="M47 29C37 43 32 55 39 65C44 70 51 70 57 66C44 67 37 52 47 29Z" fill={`url(#${id}-highlight)`} />
      <path d="M65 46C70 58 64 65 51 69C31 75 22 85 29 102C30 90 39 81 54 76C74 69 80 59 65 46Z" fill={`url(#${id}-highlight)`} />
      <path d="M91 44C98 67 81 79 60 87C43 94 37 105 44 116C44 102 57 96 75 89C94 82 102 68 91 44Z" fill={`url(#${id}-highlight)`} />
      <path d="M100 70C99 92 82 99 65 104C58 106 53 110 54 118C62 111 76 112 88 102C99 93 103 82 100 70Z" fill={`url(#${id}-highlight)`} />
      <path d="M76 8C75 15 70 21 72 27C74 34 83 35 87 29C92 22 83 15 76 8Z" fill={`url(#${id}-base)`} />
      <path d="M77 13C78 18 75 23 77 26C79 29 82 28 83 26C85 22 80 17 77 13Z" fill={`url(#${id}-highlight)`} />
      <path d="M94 24C94 32 88 39 91 45C95 54 107 53 110 44C112 37 103 30 94 24Z" fill={`url(#${id}-base)`} />
      <path d="M95 30C96 36 93 40 96 44C99 47 103 45 104 42C105 38 99 33 95 30Z" fill={`url(#${id}-highlight)`} />
    </svg>
  );
}
