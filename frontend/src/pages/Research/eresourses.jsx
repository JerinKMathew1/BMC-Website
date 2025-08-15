import React from "react";
import "./eresourses.css";
import libapp from '../../assets/img_conferences/libapp.jpg';


const LibraryResources = () => {
  return (
    <div className="library-resources">
      <div className="space4"></div>
      <h1>Digital e-Resources</h1>

      <section>
        <h2>Knimbus e-Library Platform</h2>
        <p>
          Our college library also facilitates the Knimbus e-Library platform. Knimbus curates and categorizes high-quality content useful for students, including thousands of open-access journals published by Elsevier, ScienceDirect, Taylor and Francis, e-books, videos, research theses, and course documents. It provides access to more than 18,000 full-text e-journals and over 85,000 e-books. The Mobile eLibrary App (mLibrary) offers a multi-format content delivery app for users to consume eBook collections, articles, e-course materials, the latest journal issues, and multimedia learning content. Patrons can access the entire library on their smartphone from anywhere, at any time. The Mobile eLibrary App integrates the OPAC records so that patrons can check the availability of physical books. Knimbus Mobile App is available for both Android and iOS. A smartphone with internet connectivity is required to use the Mobile App.
        </p>

        {/* 🖼️ Your image in between sections */}
        <div className="image-container">
          <img src={libapp} alt="Resources" />
        </div>
      </section>

      <section>
        <h2>DELNET</h2>
        <p>
          Our college library also facilitates the DELNET database, which has a network of about 6,300 libraries providing access to more than 7.9 million full-text documents including e-books, e-articles, and e-journals. It provides facilities for subscribing to various Indian and foreign periodicals in different disciplines. It also provides access to the ‘World eBook Library’ with nearly 3 million e-books and more than 30 million catalog records of books, journals, articles, etc., with the facility to borrow books and get copies of journal articles.
        </p>
      </section>

      <section>
        <h2>National Digital Library</h2>
        <p>
          Our college library is a registered member of the National Digital Library, an initiative of MHRD, Government of India. NDL India is designed to hold content in any language and provides interface support for leading Indian languages. It is arranged to provide support for all academic levels including researchers and lifelong learners, all disciplines, all popular forms of access devices, and differently-abled learners. It is being developed to help students prepare for entrance and competitive examinations, enable people to learn and adopt best practices from all over the world, and facilitate researchers to perform interlinked exploration from multiple sources.
        </p>
      </section>
    </div>
  );
};

export default LibraryResources;
