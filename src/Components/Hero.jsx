import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import heroImage from "../assets/images/hero.webp"

gsap.registerPlugin(useGSAP)

function Hero() {
    const sectionRef = useRef(null)

    useGSAP(() => {
        const media = gsap.matchMedia()

        media.add("(prefers-reduced-motion: no-preference)", () => {
            const reveal = gsap.timeline()

            reveal.from(".hero__content", {
                y: 30,
                duration: 0.7,
                ease: "power1.inOut",
            }, 0)

            reveal.from(".hero__content", {
                opacity: 0,
                duration: 0.9,
                ease: "power1.inOut",
            }, 0)
        })

        return () => media.revert()
    }, { scope: sectionRef })

    return (
        <section 
        className="hero"
        ref={sectionRef}
        id="home" 
        aria-label="hero"
        >

            <img
            className="hero__image"
            src={heroImage}
            alt=""
            fetchPriority="high"
            />
        

            <div className="hero__content">
                <h1 className="hero__title">
                Mer ro. <br />Klarere fokus.
                </h1>
                <p className="hero__text">
                Mindfulnesscoaching og praktiske workshops for deg og din bedrift. Rom for å stoppe opp, finne balanse og være mer til stede i hverdagen.
                </p>

                <a
                className="hero__button"
                href="#"
                onClick={(event) => event.preventDefault()}
                >
                Book samtale {" "}
                <svg
                    className="hero__arrow"
                    viewBox="0 0 42 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                >
                    <path className="hero__arrow-line" d="M0 8H24" />
                    <path className="hero__arrow-head" d="M18 3L24 8L18 13" />
                </svg>
                </a>
            </div>
        </section>
    )
    }

export default Hero
