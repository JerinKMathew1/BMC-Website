import React, { useEffect, useState } from 'react';
import { Users, Monitor, TrendingUp, FlaskConical, Calendar, MapPin, Phone, Mail, Quote } from 'lucide-react';
import './dept.css'; // Import the CSS file
import axios from 'axios';
import { useParams } from 'react-router-dom';





export default function MechDepartmentPage() {
  const [activeTab, setActiveTab] = useState('Overview');
  const { departmentName } = useParams();  // captures 'cse', 'me', etc.
  const [faculty, setFaculty] = useState([]);

  const strengths = [
    {
      icon: <Users className="strength-icon" />,
      title: "Expert Faculty",
      description: "Our department boasts a team of highly qualified faculty members with expertise in various domains of Computer Science."
    },
    {
      icon: <Monitor className="strength-icon" />,
      title: "Modern Infrastructure",
      description: "State-of-the-art laboratories equipped with the latest hardware and software resources."
    },
    {
      icon: <TrendingUp className="strength-icon" />,
      title: "Excellent Placements",
      description: "Consistent record of excellent placements in top companies with competitive packages."
    },
    {
      icon: <FlaskConical className="strength-icon" />,
      title: "Research Focus",
      description: "Strong emphasis on research with dedicated labs for various specializations."
    }
  ];
  const eventsData=[
  {
    id: 1,
    program: "RC AIRCRAFT DESIGNING, FABRICATING AND FLYING WORKSHOP (PRANAV PONNAGANTI)",
    date: "16 OCTOBER 2017"
  },
  {
    id: 2,
    program: "WORKSHOP ON SURFACE MODELLING (CAD)",
    date: "6 FEBRUARY 2018"
  },
  {
    id: 3,
    program: "SEMINAR ON WORLD SCIENCE DAY 2018 (SREEHARI M)",
    date: "10 NOVEMBER 2018"
  },
  {
    id: 4,
    program: "MERCEDES BENZ IC ENGINE OVERHAULING WORKSHOP (PRO TREX)",
    date: "15 & 16 FEBRUARY 2019"
  },
  {
    id: 5,
    program: "UNDERSTANDING THE BASICS OF INTELLECTUAL PROPERTY RIGHTS (SREEKUMAR R)",
    date: "25 SEPTEMBER 2019"
  },
  {
    id: 6,
    program: "TALK ON NATIONAL SCIENCE DAY 2020 (DR. ARUN UNNIKRISHNAN)",
    date: "28 FEBRUARY 2020"
  },
  {
    id: 7,
    program: "WORKSHOP ON NDT AND PIPING (CADD CENTRE)",
    date: "24 & 25 MARCH 2020"
  },
  {
    id: 8,
    program: "WEBINAR ON THE NATURAL STEPS TOWARDS SUSTAINABILITY (SIJI KUMAR)",
    date: "26 MAY 2020"
  },
  {
    id: 9,
    program: "WEBINAR ON THE ELECTRIC VEHICLE – VALUE & WORLD BEATING EFFICIENCY (VIJESH M NAIR)",
    date: "06 JUNE 2020"
  },
  {
    id: 10,
    program: "WEBINAR ON BOUNDARY LAYER AND ITS APPLICATIONS (ARAVIND S BABY)",
    date: "22 JUNE 2020"
  },
  {
    id: 11,
    program: "WEBINAR ON HYPERLOOP – FIFTH MODE OF TRANSPORTATION (SUJITH S NAIR)",
    date: "29 JUNE 2020"
  },
  {
    id: 12,
    program: "AUTO TECH RACE ONLINE QUIZ",
    date: "5 NOVEMBER 2020"
  },
  {
    id: 13,
    program: "TWO STAGE PHOTOGRAPHY COMPETITION",
    date: "5 DECEMBER 2020"
  },
  {
    id: 14,
    program: "EXPERT TALK ON ENTREPRENEURSHIP DEVELOPMENT (DWARAKA UNNI)",
    date: "19 MARCH 2021"
  },
  {
    id: 15,
    program: "WEBINAR ON ARTIFICIAL INTELLIGENCE FOR MECHANICAL ENGINEERS (DR. KIM J SEELAN)",
    date: "11 MAY 2021"
  },
  {
    id: 16,
    program: "WEBINAR ON REINVENT YOUR POTENTIAL (K. SURENDRAN)",
    date: "14 MAY 2021"
  },
  {
    id: 17,
    program: "WEBINAR ON CAREER OPPORTUNITIES FOR MECHANICAL ENGINEERS IN OIL AND GAS SECTOR (ANAS ABDUL BASHEER)",
    date: "26 MAY 2021"
  },
  {
    id: 18,
    program: "WEBINAR ON LIVELIHOODS THROUGH ECO RESTORATION: NATIVE TREE DIVERSITY CONSERVATION ON DEGRADED LANDS (MEERA RAJESH)",
    date: "5 JUNE 2021"
  },
  {
    id: 19,
    program: "WEBINAR ON JUGAAD INNOVATION (ICFAI)",
    date: "16 JUNE 2021"
  },
  {
    id: 20,
    program: "WEBINAR ON MECHANICAL ENGINEERING AVENUES IN INDIAN SPACE PROGRAMME (ABHILASH K P)",
    date: "15 SEPTEMBER 2021"
  },
  {
    id: 21,
    program: "WEBINAR ON QUALITY ASSURANCE, CODES, SPECIFICATIONS AND STANDARDS (DR. ARUMUGHAM M)",
    date: "19 OCTOBER 2021"
  },
  {
    id: 22,
    program: "TALK ON ENGINEERING MADE EASY (SIJI KUMAR)",
    date: "13 DECEMBER 2021"
  },
  {
    id: 23,
    program: "WEBINAR ON ENERGY EFFICIENCY: A CLIMATE MITIGATION STRATEGY",
    date: "14 DECEMBER 2021"
  },
  {
    id: 24,
    program: "TALK ON AIR CONDITIONING (DR. RIJO JACOB THOMAS)",
    date: "26 JANUARY 2022"
  },
  {
    id: 25,
    program: "Dr. F V Albin Memorial Lecture",
    date: "27 JULY 2022"
  },
  {
    id: 26,
    program: "ROYAL CHARTER DAY",
    date: "11 SEPTEMBER 2022"
  },
  {
    id: 27,
    program: "WORLD SPACE WEEK CELEBRATION",
    date: "07 OCTOBER 2022"
  },
  {
    id: 28,
    program: "World Students Day",
    date: "26 OCTOBER 2022"
  },
  {
    id: 29,
    program: "ENERGY CONSERVATION DAY",
    date: "13 DECEMBER 2022"
  },
  {
    id: 30,
    program: "WORLD ENGINEERING DAY",
    date: "08 AUGUST 2023"
  },
  {
    id: 31,
    program: "World Engineering Day Celebration",
    date: "06 MARCH 2023"
  },
  {
    id: 32,
    program: "TRICKS AND TECHNIQUES FOR RESEARCH ARTICLE & THESIS WRITING USING MODERN E-TOOLS",
    date: "02 AUGUST 2023"
  },
  {
    id: 33,
    program: "PRATIYOGITHA",
    date: "16 SEPTEMBER 2023"
  },
  {
    id: 34,
    program: "ROYAL CHARTER DAY 2023",
    date: "19 SEPTEMBER 2023"
  },
  {
    id: 35,
    program: "Energy Conservation Day",
    date: "14 DECEMBER 2023"
  },
  { id:36,
    program:"WORLD ENGINEERING DAY",
    date:"8th April 2024"
  },
  { id:37,
    program:"AUTO EXPO",
    date:"9th May 2024"
  },
  { id:38,
    program:"NATIONAL SPACE DAY",
    date:"4th September 2024"
  }
]


  const navigationItems = [
    "Overview", "Vision & Mission", "PEO PSO", "Syllabus", "Infrastructure",
    "Activities", "Faculty & Staff", "Publications", "MoUs", "Research",
    "Placements", "Results", "Study Materials", "Mentoring System",
    "Gallery", "Distinguished Alumni"
  ];

const cseSyllabusList = [

  {
    id: '2019-btech',
    title: '2019 B.Tech',
    pdfUrl: '/pdf/COMPUTERSCIENCEANDENGINEERINGS1-S8.pdf',
    description: 'Bachelor of Technology 2019 Curriculum',
  },
  {
    id: '2024-btech',
    title: '2024 B.Tech',
    pdfUrl: '/pdf/COMPUTERSCIENCEANDENGINEERINGS1-S8.pdf',
    description: 'Bachelor of Technology 2019 Curriculum',
  },

];
  useEffect(() => {
    if (activeTab === "Faculty & Staff") {
      axios.get("http://localhost:8000/api/staff/mech/") // <-- 'cse' is department name
        .then(response => {
          setFaculty(response.data);
        })
        .catch(error => {
          console.error("Error fetching CSE staff:", error);
        });
    }
  }, [activeTab]);

  console.log("faculty", faculty)


  const renderTabContent = () => {
     const [selectedSyllabusTab, setSelectedSyllabusTab] = useState(cseSyllabusList[0].id);


    switch (activeTab) {
      case 'Overview':
        return (
          <div>
            {/* About Section */}
            <div className="about-section">
              <h2 className="section-header">ABOUT OUR DEPARTMENT</h2>
              <div className="about-text-container">
                <p className="about-text">
                 Since its inception in 2010, the Department of Mechanical Engineering of BMCE is one of the top rated among other engineering colleges affiliated to Kerala university. Department was started with a sanctioned intake of 60 students with 15 teaching faculties and mentorship of Dr F.V Albin. Later in 2015, department is re-affiliated to the APJ Abdul Kalam Technological University (KTU) and continues its successful journey in moulding talented mechanical engineers.

The Department has well equipped laboratories with new high end machines, sophisticated equipment and qualified personnel. The department has 9 laboratories with provisions for research activities. The department is well equipped with computational facilities and is having a computer integrated manufacturing lab.

Mechanical engineering association of the department ‘MEQNZO’ initiates co-curricular and extra-curricular activities for overall development of students. Numerous initiatives have already been carried out towards the employability of students. The department has signed MoU with CAD Centre Kollam and Kerala Electrical & Allied Engg. Co.Ltd., which provide an exposure to industry environment. 
                  </p>
                
              </div>
            </div>

            {/* Strengths Section */}
            <div className="strengths-section">
              <h2 className="section-header">Our Strengths</h2>
              <div className="strengths-grid">
                {strengths.map((strength, index) => (
                  <div key={index} className="strength-card">
                    <div className="strength-icon-container">
                      {strength.icon}
                    </div>
                    <h3 className="strength-title">{strength.title}</h3>
                    <p className="strength-description">{strength.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* HOD Message Section */}
            <div className="hod-section">
              <h2 className="section-header">MESSAGE FROM HOD</h2>
              <div className="hod-message-container">
                <div className="hod-profile-section">
                  <div className="hod-image-container">
                    <div className="hod-image">
                      <img
                        src="/btech/hodmech.jpg"
                        alt="Mr. Abraham Sam Thomas"
                      />
                    </div>
                    <div className="hod-details">
                      <h3 className="hod-name">Mr. Abraham Sam Thomas</h3>
                      <p className="hod-title">Head of Department</p>
                    </div>
                  </div>
                  <div className="hod-message-content">
                    <Quote className="quote-icon" />
                    <blockquote className="hod-message-text">
                      <p className="italic">
                        Welcome to the Department of Mechanical Engineering. Our department blends traditional engineering principles with modern advancements to train students as versatile engineers and problem solvers.</p>
                      <p className='italic'>
                       With a strong focus on design, manufacturing, and thermal sciences, the department encourages analytical thinking, practical learning, and research that address the technological needs of society. </p>


                    </blockquote>
                    <div className="hod-contact">
                      {/* <strong>Contact:</strong> dennisemathew@gmail.com | 9451744441 */}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Latest Announcements */}
            <div className="announcements-container">
              <h3 className="announcements-header">
                <Calendar className="announcements-icon" />
                Latest Announcements
              </h3>
              <div className="announcements-list">
                <div className="announcement-item">
                  <h4 className="announcement-title">Upcoming Workshop on AI</h4>
                  <p className="announcement-date">Date: October 15, 2023</p>
                </div>
                <div className="announcement-item">
                  <h4 className="announcement-title">Research Symposium 2024</h4>
                  <p className="announcement-date">Registration now open</p>
                </div>
              </div>
            </div>
          </div>
        );
        case "Gallery":
      window.location.href = "/gallery"; // Redirect to external page
      return null; // Optional: avoid rendering anything


      case 'Vision & Mission':
        return (
          <div>
            <h2 className="section-header">Vision & Mission</h2>
            <div className="vision-mission-container">
              <div className="vision-card">
                <h3 className="vision-title">Vision</h3>
                <p className="about-text">
                 To nurture students and equip them with fundamental and innovative concepts in Mechanical Engineering, thereby making them passionate for technical research, career and social development. </p>
              </div>
              <div className="mission-card">
                <h3 className="mission-title">Mission</h3>
                <ul className="mission-list">
                  <li>To provide a challenging atmosphere to impart creativity and innovation, thereby moulding students to focus on latest advancements in mechanical engineering.</li>
                  <li>Smarten up students to become self sustained professionals to explore all opportunities for holistic development upholding moral and ethical values.</li>
                  </ul>
              </div>
            </div>
          </div>
        );
         case 'PEO PSO':
        return (
          <div>
            <h2 className="section-header">PEO PSO</h2>
            <div className="vision-mission-container">

              <div className="mission-card">
                <h3 className="mission-title">PROGRAM EDUCATIONAL OBJECTIVES</h3>
                <ul className="mission-list">
                  <p className="about-text">
                  <li>PO1. Graduates of the program with solid foundation in core and allied areas of mechanical Engineering to become a competent professional.</li>
                  <li>PO2. Graduates will recognize the need for innovations and entrepreneurship to attain sustainable technical development in the industry and society.</li>
                  <li>PO3: Graduates will efficiently develop multidisciplinary products by adopting analytical, numerical and experimental techniques along with strict professional ethics and leadership skills.</li>
                  <li>PO4. Graduates inculcate an urge for higher studies, research and other career developmental activities.</li>
                   </p>
                </ul>
              </div>
              <div className="mission-card">
                <h3 className="mission-title">PROGRAM OBJECTIVE (PO)</h3>
                <ul className="mission-list">
                  <p className="about-text">
                  <li>PO 1: Engineering Knowledge</li>
                  <li>PO 2: Problem Analysis</li>
                  <li>PO 3: Design/development of solutions</li>
                  <li>PO 4: Conduct investigations of complex Problems</li>
                  <li>PO 5: Modern tool usage</li>
                  <li>PO 6: The engineer and society</li>
                  <li>PO 7: Environment and sustainability</li>
                  <li>PO 8: Ethics</li>
                  <li>PO 9: Individual and team work</li>
                  <li>PO 10: Communication</li>
                  <li>PO 11: Project management and finance</li>
                  <li>PO 12: Life-long learning</li>
                  </p>
                </ul>
              </div>
              <div className="mission-card">
                <h3 className="mission-title">PROGRAMME SPECIFIC OUTCOMES (PSOS)</h3>
                <ul className="mission-list">
                  <p className="about-text">
                  <li>PSO 1: Apply their knowledge in the domain of engineering mechanics, thermal and fluid sciences to solve engineering problems utilizing advanced technology.</li>
                  <li>PSO 2: Successfully apply the principles of design, analysis and implementation of mechanical systems/processes which have been learned as a part of the curriculum.</li>
                  <li>PSO 3: Develop and implement new ideas on product design and development in the field of mechanical engineering with the help of modern CAD/CAM tools, while ensuring best manufacturing practices.</li>
                  </p>
                </ul>
              </div>
            </div>
          </div>);
           case 'Syllabus':
  const currentSyllabus = cseSyllabusList.find(item => item.id === selectedSyllabusTab);

  return (
    <div className="syllabus-tab">
      <h2 className="syllabus-title">CSE Syllabus</h2>

      <div className="syllabus-buttons">
        {cseSyllabusList.map((item) => (
          <button
            key={item.id}
            className={`syllabus-button ${selectedSyllabusTab === item.id ? 'active' : ''}`}
            onClick={() => setSelectedSyllabusTab(item.id)}
          >
            {item.title}
          </button>
        ))}
      </div>

      {currentSyllabus && (
        <div className="pdf-container">
          <div className="pdf-header">
            <h3>{currentSyllabus.title}</h3>
            <p>{currentSyllabus.description}</p>
            <div className="pdf-actions">
              <a
                href={currentSyllabus.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View
              </a>
              <a
                href={currentSyllabus.pdfUrl}
                download
              >
                Download
              </a>
            </div>
          </div>

          {/* Use Google Docs viewer fallback if needed */}
          <iframe
            src={`https://docs.google.com/gview?url=${encodeURIComponent(
              window.location.origin + currentSyllabus.pdfUrl
            )}&embedded=true`}
            width="100%"
            height="600px"
            frameBorder="0"
            title={currentSyllabus.title}
          ></iframe>
        </div>
      )}
    </div>
  );


      case 'Faculty & Staff':
        return (
          <div>
            <h2 className="section-header">Faculty & Staff</h2>
            <div className="faculty-grid">
              {faculty.map((staff, index) => (
                <div className="faculty-card" key={index}>
                  <img
                    src={staff.photo} // ✅ correct
                    className="faculty-avatar-img"
                    alt={staff.name}
                  />
                  <h3 className="faculty-name">{staff.name}</h3>
                  <p className="faculty-position">{staff.designation}</p>
                </div>
              ))}

            </div>
          </div>
        );
   case 'Activities':
        return(
          <div className="activities-container">
  {/* Header */}
  {/* <div className="activities-header">
    <h1 className="activities-title">Activities</h1>
  </div> */}

  {/* Description */}



  {/* Events Section */}
  <div className="activities-events">
    <div className="events-header">
      <h2>EVENTS ORGANIZED</h2>
    </div>

    {/* Table */}
    <div className="table-container">
      <table className="events-table">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Program</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {eventsData.map((event, index) => (
            <tr
              key={event.id}
              className={index % 2 === 0 ? 'row-even' : 'row-odd'}
            >
              <td>{event.id}</td>
              <td>{event.program}</td>
              <td>{event.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</div>


        );


      default:
        return (
          <div>
            <h2 className="section-header">{activeTab}</h2>
            <p className="about-text">Content for {activeTab} will be added here.</p>
          </div>
        );
    }
  };

  
  return (
    <div className="cs-department-page">
      {/* Banner Section */}
      <div className="banner-section">
          <div className="banner-image">
            <img
              src="https://res.cloudinary.com/dnqzz8qlz/image/upload/v1749750835/cld-sample-2.jpg"
              alt="Banner"
            />
            <div className="banner-overlay"></div>
          </div>
          <div className="banner-content">
            <div>
              <h1 className="banner-title">
                Department of Mechanical Engineering
              </h1>
              <p className="banner-subtitle">
                Innovation, Excellence & Empowerment
              </p>
            </div>
          </div>
        </div>

      <div className="main-container">
        {/* Main Content */}
        <div className="content-card">
          {renderTabContent()}
        </div>

        {/* Sidebar */}
        <div className="rightbar">
          <div className="navigation-card">
            {/* <div className="navigation-header">
              <h3 className="navigation-title">Quick Navigation</h3>
            </div> */}
            <div className="navigation-list">
              {navigationItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(item)}
                  className={`navigation-item ${activeTab === item ? 'active' : ''}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>


        </div>
      </div>

      {/* Footer spacing */}
      <div className="footer-spacing"></div>
    </div>
  );
}