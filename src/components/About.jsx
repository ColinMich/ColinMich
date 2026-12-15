import React from "react";
import Tilt from 'react-parallax-tilt';
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className='xs:w-[250px] w-full'>
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className='w-full violet-gradient p-[1px] rounded-[20px] shadow-card'
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
      >
        <img
          src={icon}
          alt='web-development'
          className='w-16 h-16 object-contain'
        />

        <h3 className='text-white text-[20px] font-bold text-center'>
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>A little about me.</h2>
      </motion.div>

      <div className='mt-8 grid items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)] lg:gap-16'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='text-secondary text-base max-w-4xl leading-8'
        >
          I’m a full-stack software engineer at Torcue AI, building web applications across the frontend and backend. My work is grounded in modern JavaScript and Python tools, with a growing focus on practical AI applications.
          <br /><br />I hold a B.Tech in Computer Science and Engineering with a minor in Robotics and Automation from Rajagiri School of Engineering & Technology, Kochi. I’m currently pursuing an e-M.Tech in AI, ML & Data Science at IIIT Kottayam.
        </motion.p>
        <motion.figure variants={fadeIn("up", "tween", 0.15, 0.6)} className='relative mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end'>
          <img src='/images/colin-michael.jpg' alt='Colin Michael in a charcoal suit and tie' width='896' height='1068' loading='lazy' className='aspect-[4/5] w-full rounded-2xl object-cover object-top' />
          <figcaption className='mt-3 text-xs uppercase tracking-[0.18em] text-secondary'>Colin Michael · Software Engineer II</figcaption>
        </motion.figure>
      </div>

      <div className='mt-20 flex flex-wrap gap-10'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
