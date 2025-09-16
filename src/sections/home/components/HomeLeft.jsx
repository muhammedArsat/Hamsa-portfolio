import React from "react";
import { Github, Linkedin, Twitter } from "lucide-react";
import BlurText from "./BlurText";
import TypingEffect from "./WritingEffect";
import { motion } from "framer-motion";

const HomeLeft = () => {
  return (
    <div className="flex-col justify-center items-center max-w-3xl space-y-4">
      <h2 className=" flex justify-start items-center">
        <span className="text-purple-800">{"<"}</span>
        <BlurText text=" Hello" delay={100} animateBy="chars" direction="top" />
        <span className="text-purple-800">{">"}</span>
      </h2>

      <h3>
        <BlurText
          text="I'm Hamsavardhini B ✨"
          delay={120}
          animateBy="words"
          direction="top"
          className="text-2xl font-bold"
        />
      </h3>

      <TypingEffect />

      <BlurText
        text="Always curious, always learning — exploring <frontend>, <backend>, and <fullstack> journeys"
        delay={80}
        animateBy="words"
        direction="top"
        className="max-w-xl"
      />

      <motion.div
        className="flex justify-start items-center space-x-4 mb-4 dark:text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        <Github />
        <Linkedin />
        <Twitter />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1.2 }}
      >
        <button className="font-body hover:bg-purple-800/90 hover:scale-105 cursor-pointer transition-all duration-300 active:bg-purple-900/50 bg-purple-800 text-white px-4 py-2 rounded-full">
          Download CV
        </button>
      </motion.div>
    </div>
  );
};

export default HomeLeft;
