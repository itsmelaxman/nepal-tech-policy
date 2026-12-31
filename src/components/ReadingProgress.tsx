import { useEffect, useRef } from "react";

export function ReadingProgress() {
  const ref = useRef<HTMLProgressElement>(null);
  useEffect(() => {
    function update() {
      const distance = document.documentElement.scrollHeight - innerHeight;
      if (ref.current) ref.current.value = distance > 0 ? scrollY / distance : 0;
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <progress ref={ref} className="reading-progress" aria-hidden="true" max={1}/>;
}
