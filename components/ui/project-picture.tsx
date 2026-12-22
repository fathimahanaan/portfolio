import art from "./project-art";

export default function ProjectPicture({ id, className = "" }: { id: string; className?: string }) {
  const picture = art[id];
  if (!picture) return null;
  return (
    <div className={`[&_svg]:w-full ${className}`} style={{ background: picture.background, color: "#352b47" }}>
      {picture.drawing}
    </div>
  );
}
