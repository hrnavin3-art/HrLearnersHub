"use client";

import React, { useEffect, useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import { FaPlay } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import MentorSection from "./Mentorcard";

/* ---------------- MENTORS ---------------- */

const mentors = [
  {
    name: "Navin",
    role: "IT Recruitment & HR Career Strategy",
    years: "8+ Years",
    bg: "linear-gradient(160deg,#c9a5f7,#8b3fe8)",
    img: "https://ik.imagekit.io/psltlu4ds/HR%20navin/image%208.png?updatedAt=1777720252004",
  },

  {
    name: "Ramya",
    role: "Communication & Confidence Building",
    years: "8+ Years",
    bg: "linear-gradient(160deg,#82c4f8,#1a6fd4)",
    img: "https://ik.imagekit.io/psltlu4ds/HR%20navin/image%208.png?updatedAt=1777720252004",
  },

  {
    name: "Melvin",
    role: "8+ Years IT Recruitment (End-To-End)",
    years: "8+ Years",
    bg: "linear-gradient(160deg,#ffe97a,#f5c800)",
    img: "https://ik.imagekit.io/psltlu4ds/HR%20navin/image%208.png?updatedAt=1777720252004",
  },

  {
    name: "Sangeetha",
    role: "HR Generalist, Payroll & Compliance",
    years: "8+ Years",
    bg: "linear-gradient(160deg,#74f0a8,#18b85c)",
    img: "https://ik.imagekit.io/psltlu4ds/HR%20navin/image%208.png?updatedAt=1777720252004",
  },

  {
    name: "Suganya",
    role: "Advanced HR Guidance",
    years: "6+ Years",
    bg: "linear-gradient(160deg,#d4d4d4,#a0a0a0)",
    img: "https://ik.imagekit.io/psltlu4ds/HR%20navin/image%208.png?updatedAt=1777720252004",
  },
];

const doubled = [...mentors, ...mentors];

export default function CoverflowCarousel() {

  const containerRef = useRef(null);

  /* ---------------- ANIMATION VARIANTS ---------------- */

  const blurReveal = {
    hidden: {
      opacity: 0,
      y: 40,
      filter: "blur(14px)",
    },

    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",

      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 60,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const stagger = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  /* ---------------- SCROLL ---------------- */

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Scroll timeline for the pinned stack:
  //   0.00 – 0.35  → card 2 slides up over card 1
  //   0.40 – 0.70  → card 3 slides up over card 2
  //   0.70 – 1.00  → HOLD: all 3 stay stacked exactly in place
  const secondCardY = useTransform(
    scrollYProgress,
    [0, 0.35],
    ["100vh", "0vh"]
  );

  const secondCardScale = useTransform(
    scrollYProgress,
    [0, 0.35],
    [0.95, 1]
  );

  const thirdCardY = useTransform(
    scrollYProgress,
    [0.4, 0.7],
    ["100vh", "0vh"]
  );

  const thirdCardScale = useTransform(
    scrollYProgress,
    [0.4, 0.7],
    [0.95, 1]
  );

  /* ---------------- IMAGES ---------------- */

  const imgs = [
    "https://images.unsplash.com/photo-1557862921-37829c790f19",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
    "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126",
  ];

  const [slide, setSlide] = useState(0);

  const mPairs = [
    [0, 1],
    [2, 3],
  ];

  const pair = mPairs[slide % mPairs.length];

  /* ---------------- TRUST STAR ---------------- */

  const TpStar = ({ size = 22 }) => (
    <div
      style={{
        width: size,
        height: size,
        background: "#00b67a",
        borderRadius: 3,
      }}
      className="flex items-center justify-center"
    >
      <svg
        viewBox="0 0 24 24"
        style={{
          width: size * 0.62,
          height: size * 0.62,
          fill: "#fff",
        }}
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    </div>
  );

  /* ---------------- PLAY BUTTON ---------------- */

  const PlayBtn = ({
    size = 46,
    className = "",
  }) => (
    <button
      className={`flex items-center justify-center bg-white rounded-full shadow-lg hover:scale-105 transition-transform cursor-pointer border-0 ${className}`}
      style={{
        width: size,
        height: size,
        flexShrink: 0,
      }}
    >
      <FaPlay
        size={size * 0.33}
        color="#111"
        style={{ marginLeft: 2 }}
      />
    </button>
  );

  /* ---------------- AVATAR STACK ---------------- */

  const AvatarStack = ({ size = 38 }) => {
    const gradients = [
      "linear-gradient(135deg,#c9a882,#a07850)",
      "linear-gradient(135deg,#9ab8d4,#6888a8)",
      "linear-gradient(135deg,#444,#222)",
    ];

    return (
      <div className="flex">
        {gradients.map((bg, i) => (
          <div
            key={i}
            style={{
              width: size,
              height: size,
              borderRadius: 10,
              background: bg,
              border: "2.5px solid #fff",
              marginLeft: i === 0 ? 0 : -10,
              flexShrink: 0,
            }}
          />
        ))}
      </div>
    );
  };

  /* ---------------- VIDEO CARD ---------------- */

  const VideoCard = ({
    imgSrc,
    width,
    height,
    playPos = "center",
    className = "",
  }) => {

    const posMap = {
      "bottom-left":
        "absolute bottom-4 left-4",

      center:
        "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",

      "center-low":
        "absolute top-[58%] left-1/2 -translate-x-1/2 -translate-y-1/2",
    };

    return (
      <div
        className={`relative rounded-2xl overflow-hidden flex-shrink-0 ${className}`}
        style={{
          width,
          height,
          background: "#ccc",
        }}
      >
        <img
          src={imgSrc}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        <PlayBtn
          className={
            posMap[playPos] || posMap.center
          }
          size={46}
        />
      </div>
    );
  };

  return (
    <>

      <MentorSection/>

      {/* ================= 60 DAYS ================= */}

      {/* Tall section = scroll length. The inner "stage" is pinned to the
          screen the whole time, so the cards stack inside it and the final
          stack holds still before the section scrolls away. */}
      <section
        ref={containerRef}
        className="relative h-[200vh] md:h-[320vh] md:mb-20 px-4"
      >

        <div className="sticky top-0 h-screen md:h-[110vh]  overflow-hidden pt-24">

          <div className="max-w-5xl mx-auto">

              {/* HEADING */}
              <motion.h2
                initial={{
                  opacity: 0,
                  y: 40,
                  filter: "blur(14px)",
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}

                transition={{
                  duration: 1,
                }}

                viewport={{ once: true }}

                className="text-xl md:text-5xl font-semibold text-center mb-10"
              >
                60 - 90 Days Transformation  roadmap
              </motion.h2>

            {/* STACK — card 1 sets the position, cards 2 & 3 sit on top of it */}
            <div className="relative">

              {/* FIRST CARD */}
              <div className="relative z-20">
                {/* CARD */}
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 80,
                  }}

                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}

                  transition={{
                    duration: 0.8,
                  }}

                  viewport={{ once: true }}

                  className="bg-[#F3F0EB] rounded-2xl p-6 md:px-8 md:py-14 shadow-sm"
                >

                  <div className="flex flex-wrap gap-3 items-center mb-6">

                    <span className="bg-black text-white text-sm md:text-lg px-3 py-1 rounded-full flex items-center gap-2">
                      📅 Month 1
                    </span>

                    <span className="bg-white text-gray-700 text-sm md:text-lg px-3 py-1 rounded-full flex items-center gap-2 shadow-sm">
                      <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                      Daily 2 Hours | Live
                    </span>

                  </div>

                  <div className="border-t border-black/10 mb-6"></div>

                  <h3 className="md:text-4xl font-semibold mb-4 tracking-wide">
                    FOUNDATION + CONFIDENCE
                  </h3>

                  <ul className="space-y-2 text-sm md:text-xl text-gray-800">
                    <li>• HR Fundamentals & IT Recruitment Basics</li>
                    <li>• Live Sourcing On Naukri & LinkedIn</li>
                    <li>• Resume Screening & ATS Practice</li>
                    <li>• Communication Training + Roleplays</li>
                  </ul>

                  <div className="mt-6 inline-block bg-white text-gray-700 text-sm md:text-xl px-4 py-2 rounded-lg shadow-sm">
                    Outcome: You Stop Fearing Calls & Interviews
                  </div>

                </motion.div>
              </div>

              {/* SECOND CARD — rests 25px below card 1's top */}
              <motion.div
                initial={{
                  opacity: 0,
                  filter: "blur(14px)",
                }}

                whileInView={{
                  opacity: 1,
                  filter: "blur(0px)",
                }}

                transition={{
                  duration: 1,
                }}

                viewport={{ once: true }}

                style={{
                  y: secondCardY,
                  scale: secondCardScale,
                }}

                className="absolute inset-x-0 top-[25px] z-30"
              >

                <div className="bg-[#B1E635] rounded-2xl p-6 md:px-8 md:py-14 shadow-xl">

                  <div className="flex flex-wrap gap-3 items-center mb-6">

                    <span className="bg-black text-white text-sm md:text-lg px-3 py-1 rounded-full flex items-center gap-2">
                      📅 Month 2
                    </span>

                    <span className="bg-[#d8ff75] text-gray-800 text-sm md:text-lg px-3 py-1 rounded-full flex items-center gap-2 shadow-sm">
                      <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                      Daily 2 Hours | Live
                    </span>

                  </div>

                  <div className="border-t border-black/10 mb-6"></div>

                  <h3 className="md:text-4xl font-semibold mb-4 tracking-wide">
                    ADVANCED HR + PLACEMENT
                  </h3>

                  <ul className="space-y-2 text-sm md:text-xl text-gray-900">
                    <li>• Salary Negotiation & Offer Handling</li>
                    <li>• Interview Coordination & HR Operations</li>
                    <li>• Payroll & HR Generalist Exposure</li>
                    <li>• Mock Interviews + Job Search Strategy</li>
                  </ul>

                  <div className="mt-6 inline-block bg-white text-gray-800 text-sm md:text-xl px-4 py-2 rounded-lg shadow-sm">
                    Outcome: You Start Attending Interviews With Confidence
                  </div>

                </div>
              </motion.div>

              {/* THIRD CARD — rests 60px below card 1's top */}
              <motion.div
                initial={{
                  opacity: 0,
                  filter: "blur(14px)",
                }}

                whileInView={{
                  opacity: 1,
                  filter: "blur(0px)",
                }}

                transition={{
                  duration: 1,
                }}

                viewport={{ once: true }}

                style={{
                  y: thirdCardY,
                  scale: thirdCardScale,
                }}

                className="absolute inset-x-0 top-[60px] z-40"
              >

                <div className="bg-[#4043FE] rounded-2xl p-6 md:px-8 md:py-14 shadow-xl">

                  <div className="flex flex-wrap gap-3 items-center mb-6">

                    <span className="bg-black text-white text-sm md:text-lg px-3 py-1 rounded-full flex items-center gap-2">
                      📅 Month 3
                    </span>

                    <span className="bg-[#e4dbff] text-gray-800 text-sm md:text-lg px-3 py-1 rounded-full flex items-center gap-2 shadow-sm">
                      <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                      Daily 1 Hour | Live
                    </span>

                  </div>

                  <div className="border-t border-black/10 mb-6"></div>

                  <h3 className="md:text-4xl font-semibold mb-4 tracking-wide">
                    STRATEGIC HR ANALYTICS PROGRAM
                  </h3>

                  <ul className="space-y-2 text-sm md:text-xl text-gray-900">
                    <li>• HR Data Analysis</li>
                    <li>• Employee Performance Tracking</li>
                    <li>• Attrition & Retention Analysis</li>
                    <li>• HR Dashboards & Reporting</li>
                  </ul>

                  <div className="mt-6 inline-block bg-white text-gray-800 text-sm md:text-xl px-4 py-2 rounded-lg shadow-sm">
                  Outcome: Become A Data-Driven HR Professional With Strong Analytical & Decision-Making Skills
                  </div>

                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

    </>
  );
}