import { lazy, Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";

import { About, Contact, CoconGallery, Experience, Hero, Navbar, Tech, Works } from "./components";

const StarsCanvas = lazy(() => import("./components/canvas/Stars"));

const App = () => {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion='user'>
      <div className='relative z-0 bg-primary'>
        <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Tech />
        <Works />
        <CoconGallery />
        <div className='relative z-0'>
          <Contact />
          <Suspense fallback={null}><StarsCanvas /></Suspense>
        </div>
      </div>
      </MotionConfig>
    </BrowserRouter>
  );
}

export default App;
