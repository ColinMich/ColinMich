import { motion } from "framer-motion";
import { technologies } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";

const Tech = () => (
  <>
    <div>
      <p className={styles.sectionSubText}>Tools of the trade</p>
      <h2 className={styles.sectionHeadText}>Skills.</h2>
    </div>
    <div className='mt-10 grid gap-4 md:grid-cols-2'>
      {technologies.map((category, index) => (
        <motion.article key={category.name} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.06 }} className='rounded-2xl border border-white/10 bg-white/[0.035] p-6'>
          <h3 className='text-sm font-semibold uppercase tracking-[0.14em] text-[#7dd3c7]'>{category.name}</h3>
          <ul className='mt-4 flex flex-wrap gap-2'>
            {category.skills.map((skill) => <li key={skill} className='rounded-full border border-white/10 px-3 py-1.5 text-sm text-white/80'>{skill}</li>)}
          </ul>
        </motion.article>
      ))}
    </div>
  </>
);

export default SectionWrapper(Tech, "skills");
