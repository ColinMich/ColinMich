import { lazy, Suspense } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
const ComputersCanvas = lazy(() => import("./canvas/Computers"));

const Hero = () => {
  return (
    <section className='relative min-h-[680px] h-[100svh] max-h-[1000px] w-full mx-auto'>
      <div
        className={`absolute inset-0 top-[150px] sm:top-[190px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        <div className='flex flex-col justify-center items-center mt-5'>
        </div>

        <div>
          <p className='text-sm uppercase tracking-[0.24em] text-secondary'>Software Engineer II · Torcue AI</p>
          <h1 className={`${styles.heroHeadText} max-w-3xl text-white`}>
            Colin Michael<span className='text-[#7dd3c7]'>.</span>
          </h1>
          <p className={`${styles.heroSubText} mt-4 text-white-100 max-w-2xl`}>
            Full Stack Software Engineer <br className='sm:block hidden' />
            Building thoughtful products, with an interest in AI engineering.
          </p>
          <div className='mt-8 flex flex-wrap gap-3'>
            <a href='#work' className='rounded-full bg-[#d8eee8] px-6 py-3 text-sm font-semibold text-[#101a1a] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7dd3c7]'>Explore projects</a>
            <a href='#contact' className='rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7dd3c7]'>Get in touch</a>
          </div>
        </div>
      </div>

      <Suspense fallback={null}>
        <ComputersCanvas />
      </Suspense>

      <div className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center'>
        <a href='#about'>
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2'>
            <motion.div
              animate={window.matchMedia("(prefers-reduced-motion: reduce)").matches ? {} : {
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-3 h-3 rounded-full bg-white mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
