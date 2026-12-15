import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { github } from "../assets";
const EarthCanvas = lazy(() => import("./canvas/Earth"));

const DeferredEarth = () => {
  const containerRef = useRef(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !("IntersectionObserver" in window)) {
      setIsNearViewport(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsNearViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: "250px" });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} aria-hidden='true' className='h-56 w-full lg:h-64 lg:w-64'>
      {isNearViewport && <Suspense fallback={null}><EarthCanvas /></Suspense>}
    </div>
  );
};

const Contact = () => (
  <div className='flex flex-col gap-8 rounded-3xl border border-white/10 bg-[#111817] p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between'>
    <div className='max-w-2xl lg:flex-1'>
      <p className={styles.sectionSubText}>Get in touch</p>
      <h2 className={`${styles.sectionHeadText} mt-2`}>Let’s build something useful.</h2>
      <p className='mt-5 max-w-xl leading-7 text-secondary'>For professional conversations and project discussions, find me on GitHub.</p>
    </div>
    <div className='flex flex-wrap gap-3'>
    <a href='https://www.linkedin.com/in/colin-michael-d16/' target='_blank' rel='noreferrer' aria-label='Connect with Colin Michael on LinkedIn' className='inline-flex w-fit items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white transition hover:border-[#7dd3c7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7dd3c7]'>
      <svg aria-hidden='true' viewBox='0 0 24 24' className='h-5 w-5 fill-current text-[#7dd3c7]'><path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.85-3.037-1.851 0-2.134 1.445-2.134 2.939v5.667H9.355V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z'/></svg>
      Connect on LinkedIn <span aria-hidden='true'>↗</span>
    </a>
    <a href='https://github.com/ColinMich' target='_blank' rel='noreferrer' aria-label='Visit Colin Michael on GitHub' className='inline-flex w-fit items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white transition hover:border-[#7dd3c7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7dd3c7]'>
      <img src={github} alt='' className='h-5 w-5 object-contain' />
      GitHub profile <span aria-hidden='true'>↗</span>
    </a>
    </div>
    <DeferredEarth />
  </div>
);

export default SectionWrapper(Contact, "contact");
