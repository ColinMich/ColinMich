import { motion } from "framer-motion";
import { education, experiences } from "../constants";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const Experience = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Professional journey</p>
      <h2 className={styles.sectionHeadText}>Experience.</h2>
    </motion.div>
    <div className='mt-10 max-w-4xl border-l border-white/15 pl-6 sm:pl-9'>
      {experiences.map((role, index) => (
        <motion.article key={role.title} className={`relative pb-9 ${index === experiences.length - 1 ? "pb-0" : ""}`}>
          <span aria-hidden='true' className='absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-[#7dd3c7] bg-primary sm:-left-[43px]' />
          <p className='text-xs font-medium uppercase tracking-[0.18em] text-[#7dd3c7]'>{role.date}</p>
          <h3 className='mt-2 text-xl font-semibold text-white'>{role.title}</h3>
          <p className='mt-1 text-sm text-secondary'>{role.company_name}</p>
        </motion.article>
      ))}
    </div>
    <motion.div variants={textVariant()} className='mt-20'>
      <p className={styles.sectionSubText}>Academic background</p>
      <h2 className={styles.sectionHeadText}>Education.</h2>
    </motion.div>
    <div className='mt-10 grid max-w-5xl gap-4 md:grid-cols-2'>
      {education.map((item) => (
        <article key={item.program} className='rounded-2xl border border-white/10 bg-white/[0.035] p-6'>
          <h3 className='text-lg font-semibold text-white'>{item.program}</h3>
          <p className='mt-2 text-sm leading-6 text-secondary'>{item.institution}</p>
          {item.detail && <p className='mt-3 text-sm text-[#7dd3c7]'>{item.detail}</p>}
          {item.date && <p className='mt-3 text-xs uppercase tracking-wider text-[#7dd3c7]'>{item.date}</p>}
        </article>
      ))}
    </div>
  </>
);

export default SectionWrapper(Experience, "experience");
