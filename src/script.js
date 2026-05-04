import { gsap } from "../node_modules/gsap/index.js";
import { ScrollTrigger } from "../node_modules/gsap/ScrollTrigger.js";

gsap.registerPlugin(ScrollTrigger);

const tween = gsap.to(".box2",{
    x:300,
    duration: 1,
    ease: "power2.inOut",
    paused: true
})

const tween2= gsap.to(".box3",{
    rotation:360,
    duration: 3,
    ease: "power2.inOut",
    paused: true
})

const timeline = gsap.timeline({
    paused: true,
    defaults:{
        ease:"power2.inOut"
    }
})
timeline.to(".box1",{
    x:300,
    duration:2,
})
timeline.to(".box1",{
    rotation:360,
    duration:3,
})
timeline.to(".box1",{
    scale:1.5,
    duration:2,
})


const playBtn = document.querySelector(".play-btn");
const reverseBtn = document.querySelector(".reverse-btn");
const rotateBtn = document.querySelector(".rotate-btn");

const timelineBtn = document.querySelector(".timeline-btn");

playBtn.addEventListener("click", () => tween.play());
reverseBtn.addEventListener("click", () => tween.reverse());
rotateBtn.addEventListener("click", () => tween2.restart());
timelineBtn.addEventListener("click", () => timeline.play());