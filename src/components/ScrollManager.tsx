"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCameraStore } from "@/store/useCameraStore";
import { useDataStore } from "@/store/useDataStore";

gsap.registerPlugin(ScrollTrigger);

export function ScrollManager() {
  const setCameraPosition = useCameraStore((state) => state.setCameraPosition);
  const setCameraTarget = useCameraStore((state) => state.setCameraTarget);
  const setActiveNode = useDataStore((state) => state.setActiveNode);

  useEffect(() => {
    // Initial state: Sun framed right-of-center so HeroText sits in clean dark space
    const proxy = {
      x: -10,
      y: 6.5,
      z: 23,
      tx: -3.2,
      ty: -0.3,
      tz: 0,
    };

    setCameraPosition([proxy.x, proxy.y, proxy.z]);
    setCameraTarget([proxy.tx, proxy.ty, proxy.tz]);
    setActiveNode(null);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#main-scroll-container",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.85,
        onLeaveBack: () => {
          setActiveNode(null);
        },
      },
      onUpdate: function () {
        setCameraPosition([proxy.x, proxy.y, proxy.z]);
        setCameraTarget([proxy.tx, proxy.ty, proxy.tz]);

        const progress = this.progress();
        const p = progress * 11;

        if (p < 0.08) setActiveNode(null);
        else if (p < 0.5) setActiveNode("sun");
        else if (p < 1.5) setActiveNode("mercury");
        else if (p < 2.5) setActiveNode("venus");
        else if (p < 3.5) setActiveNode("earth");
        else if (p < 4.5) setActiveNode("luna");
        else if (p < 5.5) setActiveNode("mars");
        else if (p < 6.5) setActiveNode("asteroid_belt");
        else if (p < 7.5) setActiveNode("jupiter");
        else if (p < 8.5) setActiveNode("saturn");
        else if (p < 9.5) setActiveNode("uranus");
        else if (p < 10.5) setActiveNode("neptune");
        else setActiveNode("pluto");
      },
    });

    const ease = "power2.inOut";

    // 1. Mercury (Dive below ecliptic, framed clear of left HUD)
    tl.to(proxy, { x: 32, y: -1.8, z: 3.2, tx: 29.5, ty: 0, tz: 0, duration: 1, ease });

    // 2. Venus (Swoop up and around)
    tl.to(proxy, { x: 56, y: 4.2, z: -7.5, tx: 60.4, ty: 0, tz: 0, duration: 1, ease });

    // 3. Earth (Lit crescent + atmospheric limb, offset right-of-center)
    tl.to(proxy, { x: 88, y: 1.8, z: 10.5, tx: 88.8, ty: 0, tz: 0, duration: 1, ease });

    // 4. Moon (Tight close-up)
    tl.to(proxy, { x: 96, y: -1.4, z: 3.2, tx: 95.8, ty: 0, tz: 0, duration: 1, ease });

    // 5. Mars (Elevated sweep)
    tl.to(proxy, { x: 116, y: 3.4, z: 7.5, tx: 119.2, ty: 0, tz: 0, duration: 1, ease });

    // 6. Asteroid Belt (Sweeping orbital vista)
    tl.to(proxy, { x: 150, y: 18, z: 25, tx: 150, ty: 0, tz: 0, duration: 1, ease });

    // 7. Jupiter (Angled slightly back from +X so Saturn never photobombs the right edge)
    tl.to(proxy, { x: 196.5, y: -2.6, z: 17, tx: 188.2, ty: -0.2, tz: 0, duration: 1, ease });

    // 8. Saturn (Fly slightly past and look back across the 45k-stone ring plane)
    tl.to(proxy, { x: 235, y: 7.5, z: 17, tx: 228.5, ty: 0, tz: 0, duration: 1, ease });

    // 9. Uranus (Dark-side crescent below)
    tl.to(proxy, { x: 271, y: -4.5, z: -14.5, tx: 270.8, ty: 0, tz: 0, duration: 1, ease });

    // 10. Neptune (Elevated approach)
    tl.to(proxy, { x: 306, y: 5.2, z: 13.5, tx: 309.2, ty: 0, tz: 0, duration: 1, ease });

    // 11. Pluto (Intimate close-up)
    tl.to(proxy, { x: 343, y: 1, z: 4, tx: 339.8, ty: 0, tz: 0, duration: 1, ease });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [setCameraPosition, setCameraTarget, setActiveNode]);

  return null;
}
