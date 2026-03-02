'use client';

interface LinkCardProps {
  name: string;
  url: string;
  icon: string;
}

export function LinkCard({ name, url, icon }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center justify-center p-8 bg-card border-4 border-foreground hover:bg-secondary hover:text-accent transition-all duration-150 active:scale-95 group cursor-pointer min-h-40"
    >
      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-center mb-2">{name}</h3>
      <p className="text-xs font-mono opacity-70 text-center break-all">
        {url}
      </p>
    </a>
  );
}
