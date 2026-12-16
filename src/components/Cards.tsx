export function Cards() {
  const layers = [
    "bg-secondary/75 border-border",
    "bg-card/80 border-border",
    "bg-secondary/90 border-primary/25",
    "bg-card/95 border-primary/45 shadow-lg",
  ];

  return (
    <div className="relative w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[440px] aspect-square mx-auto">
      {layers.map((layerClass, index) => (
        <div
          key={index}
          style={{
            top: `${index * 8}%`,
            left: `${index * 8}%`,
            zIndex: index + 1,
          }}
          className={`w-[74%] h-[74%] border absolute backdrop-blur-sm transition-transform duration-300 ${layerClass}`}
        >
          <div className="w-2.5 h-2.5 border-l-2 border-t-2 border-accent absolute top-2 left-2" />
          <div className="w-2.5 h-2.5 border-r-2 border-b-2 border-accent absolute bottom-2 right-2" />
        </div>
      ))}
    </div>
  );
}
