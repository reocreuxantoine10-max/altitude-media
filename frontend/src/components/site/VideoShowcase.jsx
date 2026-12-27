import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { showcaseVideos as videos } from "@/data/showcaseVideos";

export default function VideoShowcase() {
  const [soundOn, setSoundOn] = useState(null);
  const videoRefs = useRef([]);

  useEffect(() => {
    const start = (element) => {
      if (element.dataset.visible !== "true" || document.visibilityState !== "visible") return;
      element.play().catch(() => {});
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        target.dataset.visible = String(isIntersecting);
        if (isIntersecting) start(target);
        else target.pause();
      });
    }, { threshold: 0.2, rootMargin: "100px 0px" });
    const videosInView = videoRefs.current.filter(Boolean);
    videosInView.forEach((element) => {
      element.addEventListener("loadeddata", startLoaded);
      observer.observe(element);
    });
    function startLoaded(event) { start(event.currentTarget); }
    const resume = () => videosInView.forEach(start);
    document.addEventListener("visibilitychange", resume);
    window.addEventListener("pageshow", resume);
    return () => {
      observer.disconnect();
      videosInView.forEach((element) => element.removeEventListener("loadeddata", startLoaded));
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("pageshow", resume);
    };
  }, []);

  const toggleSound = (index) => {
    const next = soundOn === index ? null : index;
    setSoundOn(next);
    videoRefs.current.forEach((element, i) => {
      if (element) element.muted = i !== next;
    });
  };

  return <div>
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 md:gap-6">
      {videos.map((video, index) => <figure key={video.id}>
        <div className="overflow-hidden rounded-[20px] bg-foreground/5">
          <video
            ref={(node) => {videoRefs.current[index] = node;}}
            src={video.src}
            poster={video.poster}
            muted
            loop
            autoPlay
            playsInline
            webkit-playsinline="true"
            preload="metadata"
            disablePictureInPicture
            className="block aspect-[9/16] w-full object-cover" />
          
        </div>
        <figcaption className="mt-3 flex flex-col items-start gap-2 text-sm md:flex-row md:items-center md:justify-between md:gap-4 lg:flex-col lg:items-start lg:gap-3">
          <span className="font-medium leading-tight">{video.name}</span>
          <button
            type="button"
            onClick={() => toggleSound(index)}
            aria-label={`${soundOn === index ? "Couper" : "Activer"} le son : ${video.name}`}
            className="pressable flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full bg-foreground/[0.06] px-3 text-xs leading-none text-foreground hover:bg-foreground/10">
            
            {soundOn === index ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            {soundOn === index ? "Couper le son" : "Activer le son"}
          </button>
        </figcaption>
      </figure>)}
    </div>
  </div>;
}
