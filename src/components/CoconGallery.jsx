import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const photos = [
  { src: "/images/cocon-group.jpg", alt: "Colin and other attendees gathered on stage at COCON", caption: "Among the COCON community", width: 2200, height: 1467 },
  { src: "/images/cocon-badge-medal.jpg", alt: "Colin holding his COCON 2026 attendee badge and conference medal", caption: "The badge and medal from COCON 2026", width: 1800, height: 1350 },
  { src: "/images/cocon-presentation.jpg", alt: "Colin with fellow attendees on stage at COCON", caption: "A moment on the COCON stage", width: 2200, height: 1467 },
  { src: "/images/cocon-conference-materials.jpg", alt: "COCON conference materials and Cyber Passport booklets displayed at the event", caption: "Conference materials at COCON 2026", width: 1800, height: 1350 },
];

const CoconGallery = () => {
  const [activePhoto, setActivePhoto] = useState(null);

  const renderPhoto = (photo, index, isDuplicate = false) => {
    const image = (
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading='lazy'
        decoding='async'
        className='aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.025]'
      />
    );

    return (
      <motion.figure
        key={`${photo.src}-${isDuplicate ? "loop" : "photo"}`}
        aria-hidden={isDuplicate || undefined}
        variants={isDuplicate ? undefined : fadeIn("up", "tween", index * 0.12, 0.6)}
        className='group cocon-marquee__item min-w-0'
      >
        {isDuplicate ? (
          <div className='block w-full overflow-hidden rounded-2xl bg-white/5'>{image}</div>
        ) : (
          <button
            type='button'
            onClick={() => setActivePhoto(photo)}
            aria-label={`Enlarge photo: ${photo.caption}`}
            className='block w-full overflow-hidden rounded-2xl bg-white/5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7dd3c7]'
          >
            {image}
          </button>
        )}
        <figcaption className='mt-3 text-sm text-secondary'>{photo.caption}</figcaption>
      </motion.figure>
    );
  };

  useEffect(() => {
    if (!activePhoto) return undefined;
    const closeOnEscape = (event) => event.key === "Escape" && setActivePhoto(null);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activePhoto]);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Outside the editor</p>
        <h2 className={styles.sectionHeadText}>Beyond the Code – COCON Moments.</h2>
      </motion.div>
      <motion.p variants={fadeIn("", "", 0.1, 0.7)} className='mt-5 max-w-3xl text-base leading-7 text-secondary'>A few personal moments from COCON 2026, the security and hacking conference.</motion.p>
      <div className='cocon-marquee mt-10 overflow-hidden' role='region' aria-label='COCON event photos'>
        <div className='cocon-marquee__track' aria-live='off'>
          <div className='cocon-marquee__group'>
            {photos.map((photo, index) => renderPhoto(photo, index))}
          </div>
          <div className='cocon-marquee__group' aria-hidden='true'>
            {photos.map((photo, index) => renderPhoto(photo, index, true))}
          </div>
        </div>
      </div>
      {activePhoto && (
        <div role='dialog' aria-modal='true' aria-label={activePhoto.caption} onClick={() => setActivePhoto(null)} className='fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8'>
          <button type='button' autoFocus onClick={() => setActivePhoto(null)} aria-label='Close enlarged photo' className='absolute right-4 top-4 rounded-full border border-white/40 bg-black/60 px-4 py-2 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#7dd3c7]'>Close <span aria-hidden='true'>×</span></button>
          <figure onClick={(event) => event.stopPropagation()} className='max-h-full max-w-6xl'>
            <img src={activePhoto.src} alt={activePhoto.alt} width={activePhoto.width} height={activePhoto.height} className='max-h-[82vh] w-auto rounded-xl object-contain' />
            <figcaption className='mt-3 text-center text-sm text-white/80'>{activePhoto.caption}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
};

export default SectionWrapper(CoconGallery, "cocon");
