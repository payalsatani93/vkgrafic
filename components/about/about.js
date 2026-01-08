import React, { useEffect } from "react";
import { gsap } from "gsap/dist/gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import CountUp from 'react-countup';
import Link from 'next/link';
import RollingText from "../RollingText/RollingText";
import abImg from '/public/images/about-1.jpg';
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const About = (props) => {

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    useEffect(() => {

        const fadeElements = document.querySelectorAll(".fade_bottom");
        const isMobile = window.innerWidth < 1023;

        gsap.set(fadeElements, { y: 30, opacity: 0 });

        fadeElements.forEach((item) => {
            const animation = gsap.timeline({
                scrollTrigger: {
                    trigger: item,
                    start: isMobile ? "top center+=100" : "top center+=200",
                },
            });

            animation.to(item, {
                y: 0,
                opacity: 1,
                ease: "power2.out",
                duration: 1.5,
                stagger: isMobile ? 0 : 0.2,
            });
        });

        return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    }, []);

    useEffect(() => {

        const defaults = {
            duration: 1.2,
            ease: "power4.out",
            animation: "fade_from_bottom",
            once: false,
        };

        const animations = {
            fade_from_bottom: { y: 180, opacity: 0 },
            fade_from_top: { y: -180, opacity: 0 },
            fade_from_left: { x: -180, opacity: 0 },
            fade_from_right: { x: 180, opacity: 0 },
            fade_in: { opacity: 0 },
            rotate_up: { y: 180, rotation: 10, opacity: 0 },
        };

        const scrollAnimations = document.querySelectorAll(".scroll-text-animation");

        scrollAnimations.forEach((box) => {
            const animationType = animations[box.dataset.animation] || animations[defaults.animation];

            gsap.from(box, {
                ...animationType,
                duration: box.dataset.animationDuration || defaults.duration,
                scrollTrigger: {
                    trigger: box,
                    start: "top bottom+=10%",
                    toggleActions: "play none none reverse",
                    markers: false,
                },
            });
        });

        return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    }, []);

    return (
        <section className="about-section">
            <div className="container">
                <div className="about-wraper">
                    <h2 className="scroll-text-animation" data-animation="fade_from_left">Award Winning <span>Branding Agency</span>
                        providing a wide range of digital services
                        Design & <span className="color">Development</span> Expertise
                        Our team  of experts is dedicated to
                        crafting <span className="line">solutions....</span>
                        <Image src={abImg} alt="" /></h2>
                    <p className="scroll-text-animation" data-animation="fade_from_right">It has stood the test of time and proceeds
                        Elevate
                        your brand with the
                        Agencyo Agency – everything from strategy to advertising & scale.</p>
                    <div className="scroll-text-animation" data-animation="fade_from_left">
                        <Link onClick={ClickHandler} href="/about"> 
                            <RollingText text="More about us" />
                            <i className="ti-arrow-top-right"></i></Link>
                    </div>
                    <div className="funfact scroll-text-animation" data-animation="fade_from_right">
                        <div className="item">
                            <h3><span><CountUp end={150} enableScrollSpy /></span>+</h3>
                            <p><span>Clients Served</span><i className="ti-arrow-top-right"></i></p>
                        </div>
                        <div className="item">
                            <h3><span><CountUp end={50} enableScrollSpy /></span>+</h3>
                            <p><span>World Branch</span> <i className="ti-arrow-top-right"></i></p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About;
