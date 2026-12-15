import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
}) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      <article className='bg-tertiary p-5 rounded-2xl w-full h-full border border-white/5'>
        <div className='relative w-full h-[230px]'>
          <img
            src={image}
            alt={`${name} project preview`}
            className='w-full h-full object-cover rounded-2xl'
          />

          <div className='absolute inset-0 flex justify-end m-3 card-img_hover'>
            {source_code_link && <a href={source_code_link} target='_blank' rel='noreferrer' aria-label={`View ${name} source on GitHub`} className='black-gradient w-10 h-10 rounded-full flex justify-center items-center'>
              <img
                src={github}
                alt=''
                className='w-1/2 h-1/2 object-contain'
              />
            </a>}
          </div>
        </div>

        <div className='mt-5'>
          <h3 className='text-white font-bold text-[24px]'>{name}</h3>
          <p className='mt-2 text-secondary text-[14px]'>{description}</p>
        </div>

        <div className='mt-4 flex flex-wrap gap-2'>
          {tags.map((tag) => <span key={`${name}-${tag}`} className='rounded-full border border-white/10 px-2.5 py-1 text-xs text-[#7dd3c7]'>{tag}</span>)}
        </div>
      </article>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>My work</p>
        <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-5xl leading-[30px]'
        >
          A selection of projects across application development, machine learning, and simulation.
        </motion.p>
      </div>

      <div className='mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "");
