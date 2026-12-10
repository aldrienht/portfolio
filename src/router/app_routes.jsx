import { BrowserRouter, Route, Routes } from 'react-router-dom';

import About from '../components/pages/About';
import Contact from '../components/pages/Contact';
import WorkExperience from '../components/pages/WorkExperience';
import Education from '../components/pages/Education';
import Skills from '../components/pages/Skills';
import Interest from '../components/pages/Interest';
import References from '../components/pages/References';
import NotFound from '../components/pages/NotFound';

function AppRoutes() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/about" element={<About />} />
        <Route path="/work_experience" element={<WorkExperience />} />
        <Route path="/education" element={<Education />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/references" element={<References />} />
        <Route path="/interest" element={<Interest />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
