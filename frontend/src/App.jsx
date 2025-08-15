import React, { useEffect } from "react";
import Popup from './components/Popup.jsx'; 

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer/Footer.jsx";
import Header from "./components/Header/Header";
import Home from "./pages/Home/Home";
import StudentAssessment from "./pages/StudentAssessment/StudentAssessment.jsx";
import FacultyAssessment from "./pages/FacultyAssessment/FacultyAssessment.jsx"; // Add this import
import ExamGrievances from "./pages/ExamGrievances/ExamGrievances.jsx";
import Academics from "./pages/Academics/Academics.jsx"
import AIDepartmentPage from "./pages/Departments/ai.jsx";
import EceDepartmentPage from "./pages/Departments/ece.jsx";
import EeeDepartmentPage from "./pages/Departments/eee.jsx";
import CollegeAdministrationPage from "./pages/Administration/Administration";
import Cse from "./pages/Departments/cse.jsx";
import CivilDepartmentPage from "./pages/Departments/civil.jsx";
import MechDepartmentPage from "./pages/Departments/mech.jsx";
import PlacementPage from "./pages/Placements/cgpu.jsx";
import PlacementGallery from "./pages/Placements/PlacementGallery.jsx";
import CollegeGallery from "./pages/Gallery/gallery.jsx";
import About from "./pages/About/about.jsx";
import Sidebar from "./components/Sidebar/Sidebar.jsx";
import ContactPage from "./pages/Contact/contact.jsx";
import OurCampus from "./pages/About/OurCampus";
import Accrediation from "./pages/About/Accreditation";
import Disclosure from "./pages/About/Disclosure";
import IEDC from "./pages/Activities/IEDC";
import NSS from "./pages/Activities/NSS";
import IEEE from "./pages/Activities/IEEE.jsx";
import ASME from "./pages/Activities/ASME.jsx";
import Alumni from "./pages/Activities/Alumni.jsx";
import { Library, Laboratories, Hostels, Cafeteria, Transportation, MedicalCenter } from './pages/facilities/facilities.jsx';
import UnderConstruction from "./pages/underwork.jsx";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Glance from "./pages/Research/glance.jsx";
import Publications from "./pages/Research/publications.jsx";
import Conference from "./pages/Research/conferences.jsx";
import BmcTechnologies from "./pages/Research/technologies.jsx";
import AtomProject from "./pages/Research/atom.jsx";
import MoUTable from "./pages/Research/mous.jsx";
import Supervisors from "./pages/Research/supervisors.jsx";
import ResearchScholarsTable from "./pages/Research/scholars.jsx";
import FundedProjectsTable from "./pages/Research/fundedproject.jsx";
import PatentTable from "./pages/Research/patent.jsx";
import LibraryResources from "./pages/Research/eresourses.jsx";

const App = () => {

  
useEffect(() => {
  AOS.init({
    duration: 800,
    once: true,
  });
}, []);

  return (
    <Router>
      <Header />
      {/* <Popup /> */}

      <Sidebar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/academics/student-assessment" element={<StudentAssessment />} />
        <Route path="/academics/exam-grievances" element={<ExamGrievances />} />
        <Route path="/academics/faculty-assesment" element={<FacultyAssessment />} /> {/* Updated this route */}
        <Route path="/facilities/library" element={<Library />} />
          <Route path="/facilities/laboratories" element={<Laboratories />} />
          <Route path="/facilities/hostels" element={<Hostels />} />
          <Route path="/facilities/cafeteria" element={<Cafeteria />} />
          <Route path="/facilities/transportation" element={<Transportation />} />
          <Route path="/facilities/medical-center" element={<MedicalCenter />} />
        <Route path="placements/cgpu" element={<PlacementPage />} />
        <Route path="department/csedept" element={<Cse />} />
        <Route path="department/civildept" element={<CivilDepartmentPage />} />
        <Route path="department/mechdept" element={<MechDepartmentPage />} />
        <Route path="administration" element={<CollegeAdministrationPage />} />
        <Route path="department/aidept" element={<AIDepartmentPage />} />
        <Route path="department/ecedept" element={<EceDepartmentPage />} />
        <Route path="department/eeedept" element={<EeeDepartmentPage />} />

        <Route path="gallery" element={<CollegeGallery />} />
         <Route path="placements/gallery" element={<PlacementGallery />} />

        <Route path="about" element={<About />} />

        <Route path="contact" element={<ContactPage />} />
        <Route path="/our-campus" element={<OurCampus />} />
        <Route path="/accreditation" element={<Accrediation />} />
        <Route path="/disclosure" element={<Disclosure />} />
        <Route path="/iedc" element={<IEDC />} />
        <Route path="/nss" element={<NSS />} />
        <Route path="/ieee" element={<IEEE />} />
        <Route path="/asme" element={<ASME />} />
        <Route path="/alumni" element={<Alumni />} />
        <Route path="underwork" element={<UnderConstruction />} />
        <Route path="glance" element={<Glance />} />
        <Route path="publications" element={<Publications/>} />
        <Route path="conferences" element={<Conference/>} />
        <Route path="technologies" element={<BmcTechnologies/>} />
        <Route path="atom" element={<AtomProject/>} />
        <Route path="mous" element={<MoUTable/>} />
        <Route path="supervisors" element={<Supervisors/>} />
        <Route path="Scholars" element={<ResearchScholarsTable/>} />
        <Route path="fundedproject" element={<FundedProjectsTable/>} />
        <Route path="patent" element={<PatentTable/>} />
        <Route path="eresourses" element={<LibraryResources/>} />

      </Routes>
      <Footer />
    </Router>
  );
};

export default App;