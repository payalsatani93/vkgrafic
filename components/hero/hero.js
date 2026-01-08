// components/Hero.jsx

import React, { useEffect } from "react";
import { gsap } from "gsap/dist/gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Image from "next/image";

// Import your images
import Slide1 from "/public/images/slider/imoje.png";
import Slide2 from "/public/images/slider/text-o.png";
import Slide3 from "/public/images/slider/bg-img.jpg";
import Slide4 from "/public/images/slider/start.svg";
import Slide5 from "/public/images/slider/bg-shap.svg";
import Slide6 from "/public/images/slider/round-shape.png";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  useEffect(() => {
    const animatedElements = document.querySelectorAll(".new_img-animet");
    animatedElements.forEach((element) => {
      const image = element.querySelector("img");
      if (!image) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: element,
          start: "top 50%",
          toggleActions: "play none none reverse",
        },
      });

      tl.set(element, { autoAlpha: 1 });
      tl.from(element, { xPercent: -100, duration: 1.5, ease: "power2.out" });
      tl.from(image, {
        xPercent: 100,
        scale: 1.3,
        delay: -1.5,
        ease: "power2.out",
      });
    });

    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-wrap">
          <div className="title">
            <div className="splittext-line">
              <div
                className="p-style scroll-text-animation"
                data-animation="fade_from_left"
              >
                <p>Creative agency beside Watford, United Kingdom</p>
                <i className="ti-arrow-top-right"></i>
              </div>
              <h2
                className="italic scroll-text-animation"
                data-animation="fade_from_bottom"
              >
                Creative
              </h2>
              <h2 className="normal scroll-text-animation">
                branding{" "}
                {/* <Image src={Slide1} alt="icon" width={50} height={50} /> */}
              </h2>
              <h2 className="text-stroke scroll-text-animation">
                w<Image src={Slide2} alt="text-icon" width={50} height={50} />
                rld.
              </h2>
              <div
                className="p-style-s2 scroll-text-animation"
                data-animation="fade_from_right"
              >
                <p>
                  Elevate your brand with the Agencyo Agency – everything from
                  strategy to advertising & scale.
                </p>
              </div>
            </div>
            <div className="content_middle">
              <Image src={Slide3} alt="background" width={800} height={600} />
            </div>
          </div>
          <div className="start new_img-animet">
            <Image
              data-speed="0.8"
              src={Slide4}
              alt="start"
              width={100}
              height={100}
            />
          </div>
        </div>
      </div>
      <div className="bg-shape">
        <Image src={Slide5} alt="background shape" width={800} height={600} />
      </div>
      <div className="round-shape">
        <Image src={Slide6} alt="round shape" width={100} height={100} />
      </div>
    </section>
  );
};

export default Hero;
