import { useState } from "react";
import { Camera } from "lucide-react";

interface OrbitPhotoProps {
  src: string;
  alt: string;
  angle: number;
  tilt: number;
}

export default function OrbitPhoto({ src, alt, angle, tilt }: OrbitPhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className="orbit-item"
      style={
        {
          "--orbit-angle": `${angle}deg`,
        } as React.CSSProperties
      }
    >
      <div className="orbit-item__counter-spin">
        <div
          className="group flex h-full w-full flex-col rounded-[3px] bg-white p-[7%] pb-[16%] shadow-[0_14px_28px_-10px_rgba(219,39,119,0.4)] transition-transform duration-300 hover:z-10 hover:scale-110"
          style={{ transform: `rotate(${tilt}deg)` }}
        >
          <div className="h-full w-full overflow-hidden bg-blush-light">
            {!failed ? (
              <img
                src={src}
                alt={alt}
                onError={() => setFailed(true)}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-blush-light text-mauve">
                <Camera className="h-1/4 w-1/4 opacity-60" strokeWidth={1.5} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
