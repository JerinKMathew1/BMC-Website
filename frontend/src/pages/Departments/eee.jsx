import React, { useEffect, useState } from 'react';
import { Users, Monitor, TrendingUp, FlaskConical, Calendar, MapPin, Phone, Mail, Quote } from 'lucide-react';
import './dept.css'; // Import the CSS file
import axios from 'axios';
import { useParams } from 'react-router-dom';





export default function EeeDepartmentPage() {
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
    program: "FIVE DAY WORKSHOP ON IMAGE PROCESSING",
    date: "06/05/2024 – 10/05/2024"
  },
  {
    id: 2,
    program: "WORKSHOP ON FUNDAMENTALS OF ROBOTICS",
    date: "14/11/2023"
  },
  {
    id: 3,
    program: "WORKSHOP ON FUNDAMENTALS OF MATLAB",
    date: "17/10/2023"
  },
  {
    id: 4,
    program: "THREE DAY FDP ON ELECTRICAL SYSTEM DESIGN",
    date: "30/01/2023 – 01/02/2023"
  },
  {
    id: 5,
    program: "CERTIFICATE PROGRAM ON SPECIAL ELECTRIC MACHINES & DRIVES",
    date: "09/01/2017 – 13/01/2017"
  },
  {
    id: 6,
    program: "TROUBLESHOOTING OF ELECTRICAL AND ELECTRONIC HOME APPLIANCES",
    date: "01/03/2017"
  },
  {
    id: 7,
    program: "WORKSHOP ON REVIT MEP",
    date: "04 & 05/08/2017"
  },
  {
    id: 8,
    program: "WORKSHOP ON SMART GRID AND SOLAR POWER",
    date: "24 & 25/08/2017"
  },
  {
    id: 9,
    program: "WORKSHOP ON AUTOCAD ELECTRICAL",
    date: "20/09/2017"
  },
  {
    id: 10,
    program: "WORKSHOP ON AUTODESK AUTOCAD",
    date: "23/02/2018"
  },
  {
    id: 11,
    program: "STUDENT CHAPTER – THE INSTITUTION OF ENGINEERS (INDIA)",
    date: "29/03/2018"
  },
  {
    id: 12,
    program: "INTERNSHIP PROGRAM – KEL KUNDARA",
    date: "18/06/2018 – 22/06/2018"
  },
  {
    id: 13,
    program: "WORKSHOP ON PHOTOVOLTAIC SYSTEM",
    date: "10 & 11/09/2018"
  },
  {
    id: 14,
    program: "JOB TRAINING – VHSE STUDENTS",
    date: "05/10/2018 – 26/10/2018"
  },
  {
    id: 15,
    program: "WORKSHOP ON COMPUTER BASED DESIGN OF ELECTRICAL SYSTEM",
    date: "24/10/2018"
  },
  {
    id: 16,
    program: "WORKSHOP ON AUTODESK PRIMAVERA",
    date: "16 & 17/11/2018"
  },
  {
    id: 17,
    program: "SMARTGRID PROTECTION USING IED’S AND SCADA",
    date: "11 & 12/03/2019"
  },
  {
    id: 18,
    program: "WORKSHOP ON AUTOCAD ELECTRICAL",
    date: "10 & 11/04/2019"
  },
  {
    id: 19,
    program: "CERTIFICATE PROGRAM ON POWER WORLD SIMULATOR",
    date: "19/08/2019 – 23/08/2019"
  },
  {
    id: 20,
    program: "JOB TRAINING – VHSE STUDENTS",
    date: "30/09/2019 – 17/10/2019"
  },
  {
    id: 21,
    program: "ENERGY MANAGEMENT & ENERGY MANAGEMENT PLANNING",
    date: "10 & 11/10/2019"
  },
  {
    id: 22,
    program: "WORKSHOP ON AUTOCAD FUSION 360",
    date: "03 & 04/11/2019"
  },
  {
    id: 23,
    program: "WORKSHOP ON IMPORTANCE OF ELECTRICAL SAFETY",
    date: "23 & 24/01/2020"
  },
  {
    id: 24,
    program: "FDP ON INDUSTRIAL APPLICATION IN POWER ELECTRONICS",
    date: "02 & 03/03/2020"
  },
  {
    id: 25,
    program: "WEBINAR ON AN INTRODUCTION TO ROBUST CONTROL",
    date: "19/05/2020"
  },
  {
    id: 26,
    program: "WEBINAR ON CONTROL STRATEGIES FOR THERMOELECTRIC GENERATOR FED POWER CONVERTERS",
    date: "21/05/2020"
  },
  {
    id: 27,
    program: "WEBINAR ON OVERVIEW OF MATLAB TOOLBOX ON POWER ELECTRONICS",
    date: "13 & 14/05/2021"
  },
  {
    id: 28,
    program: "WEBINAR ON FUNDAMENTAL STEPS IN RESEARCH",
    date: "26/05/2021"
  }
];
const infrastructureData = [
  {
    id: 1,
    facility: 'Surveying Laboratory',
    details: 'Equipped with total station, theodolite, plane table, GPS, and leveling instruments for field surveys.'
  },
  {
    id: 2,
    facility: 'Geotechnical Engineering Lab',
    details: 'Includes apparatus for soil classification, permeability, compaction, and strength testing.'
  },
  {
    id: 3,
    facility: 'Transportation Engineering Lab',
    details: 'Features equipment for bitumen testing, aggregate analysis, and traffic studies.'
  },
  {
    id: 4,
    facility: 'Environmental Engineering Lab',
    details: 'Furnished with water/wastewater testing kits and air quality monitoring devices.'
  },
  {
    id: 5,
    facility: 'Strength of Materials Lab',
    details: 'Includes UTM, compression testing machine, torsion testing apparatus, and impact testing machines.'
  },
  {
    id: 6,
    facility: 'Hydraulics and Fluid Mechanics Lab',
    details: 'Contains flow measurement setups, pumps, notches, and hydraulic bench systems.'
  },
  {
    id: 7,
    facility: 'Computer Aided Design (CAD) Lab',
    details: '20+ high-performance systems with AutoCAD, STAAD Pro, and Revit software.'
  },
  {
    id: 8,
    facility: 'Concrete Technology Lab',
    details: 'Facilities for mix design, slump cone test, compaction factor test, and curing equipment.'
  },
  {
    id: 9,
    facility: 'Structural Engineering Lab',
    details: 'Test rigs for beams, columns, and structural models under static and dynamic loads.'
  },
  {
    id: 10,
    facility: 'Project & Research Lab',
    details: 'Dedicated space for student innovation and final year project development.'
  }
];

  const publicationsData = [
    {
      sl: 1,
      title: "An efficient low noise amplifier for biomedical application based on LCSA",
      authors: "Vishu V",
      department: "EEE",
     
      issn: "ISSN No: 1006-7930 ",
      doi: ""
    },
    {
      sl: 2,
      title: "An MSSO Based optimized low noise amplifier for biomedical application",
      authors: "Vishu V",
      department: "EEE",
    
      issn: "	ISSN No 1006-7930",
      doi: ""
    },
    {
      sl: 3,
      title: "An efficient low noise amplifier for biomedical applications based on LCSA",
      authors: "Karthika M S",
      department: "EEE",
    
      issn: "ISSN No: 1006-7930",
      doi: ""
    },
    {
      sl: 4,
      title: "A prediction horizon in control technique of the DC-DC boost converter based on DLMNN",
      authors: "Karthika M S",
      department: "EEE",
     
      issn: "",
      doi: ""
    },
    {
      sl: 5,
      title: "An R-OPID controller for speed control of Brushless DC motors for energy conservation of electrical machines",
      authors: "Chinnu U S",
      department: "EEE",
    
      issn: "ISSN No: 1006-7930",
      doi: ""
    },
    {
      sl: 6,
      title: "A new process control method for compensation of voltage sags based on the multifunctional dynamic voltage restorer",
      authors: "Chinnu U S",
      department: "EEE",
      journal: "",
     
      issn: "ISSN No: 1006-7930",
      doi: ""
    },
    {
      sl: 7,
      title: " An MSSO based optimized low noise amplifier for biomedical application",
      authors: "Priya A Geevarghese",
      department: "EEE",
    
      issn: "ISSN No: 1006-7930",
      doi: ""
    },
    {
      sl: 8,
      title: "A new process control method for compensation of voltage sags based on the multifunctional dynamic voltage restorer",
      authors: "Priya A Geevarghese",
      department: "EEE",
      
      issn: "ISSN No: 1006-7930",
      doi: ""
    },
    {
      sl: 9,
      title: "A secure SHA-MECC based privacy preserving data aggregation system with fault tolerance for smart grids",
      authors: "Sujatha S",
      department: "EEE",
     
      issn: "ISSN No: 1006-7930",
      doi: ""
    },
    {
       sl: 10,
      title: "Fault Diagnoses for Three Phase Inverter of the Power Electronic Converter using DWT and MANFIS",
      authors: "Sujatha S",
      department: "EEE",
     
      issn: "ISSN No: 1006-7930",
      doi: ""
    },
    {
      sl: 11,
      title: " A prediction horizon in control technique of the DC-DC boost converter based on DLMNN",
      authors: "Sonia Dathan",
      department: "EEE",
   
      issn: "ISSN:1006-7930 ",
      doi: ""
    },
    {
     sl: 12,
      title: "An IDCNN based prediction horizon in extended state model of control technique of the converters",
      authors: "Sonia Dathan",
      department: "EEE",
   
      issn: "ISSN:1006-7930 ",
      doi: ""
    },
    {
      sl: 13,
      title: " A secure SHA-MECC based privacy preserving data aggregation system with fault tolerance for smart grids",
      authors: "Shyma S",
      department: "EEE",
     
      issn: "ISSN No: 1006-7930",
      doi: ""
    },
     {
      sl: 14,
      title: " An R-OPID controller for speed control of Brushless DC motors for energy conservation of electrical machines",
      authors: "Shyma S",
      department: "EEE",
     
      issn: "ISSN No: 1006-7930",
      doi: ""
    },
     {
      sl: 15,
      title: "An IDCNN based prediction horizon in extended state model of control technique of the converters",
      authors: "Hyma H S",
      department: "EEE",
     
      issn: "ISSN No: 1006-7930",
      doi: ""
    },
       {
      sl: 16,
      title: "Fault Diagnoses for Three Phase Inverter of the Power Electronic Converter using DWT and MANFIS",
      authors: "Hyma H S",
      department: "EEE",
     
      issn: "ISSN No: 1006-7930",
      doi: ""
    }
  ];

  const navigationItems = [
    "Overview", "Vision & Mission", "PEO PSO", "Syllabus", "Infrastructure",
    "Activities", "Faculty & Staff", "Publications", "MoUs",
    "Gallery", 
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
      axios.get("http://localhost:8000/api/staff/eee/") // <-- 'cse' is department name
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
                <p className="about-text">The Department of Electrical and Electronics Engineering was established in the year 2006 with the under graduate program to fulfill the aspiration of common people to make their wards professionally qualified Electrical and Electronics Engineers. The Department has always exerted the best of its effort to meet the objectives of achieving technical excellence in the areas of Electrical and Electronics Engineering such as Electrical Machines and Drives ,Instrumentation and Automation and Power systems supported by a high ended software training to take up Electrical Engineering System Design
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
                        src="/btech/hodeee.jpg"
                        alt="Mr. Vishu V"
                      />
                    </div>
                    <div className="hod-details">
                      <h3 className="hod-name">Mr. Vishu V</h3>
                      <p className="hod-title">Head of Department</p>
        
                    </div>
                  </div>
                  <div className="hod-message-content">
                    <Quote className="quote-icon" />
                    <blockquote className="hod-message-text">
                      <p className="italic">
                       Welcome to the Department of Electrical and Electronics Engineering. Our mission is to spark curiosity and prepare students to lead in the design, generation, and application of electrical and electronic systems. </p>
                      <p className='italic'>
                       The department continually evolves with advancements in power systems, automation, and electronics. We aim to instill strong technical skills and innovation-driven thinking in our students.
                      </p>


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
                  To mould globally proficient, dynamic Electrical engineers and successful entrepreneurs contributing to nation's economic growth. </p>
              </div>
              <div className="mission-card">
                <h3 className="mission-title">Mission</h3>
                <ul className="mission-list">
                  <li>To Provide comprehensive training in the field of Electrical Engineering and there by bridging the gap between industry and academia.</li>
                  <li>To Equip Students as socially committed citizens and resourceful professionals.</li>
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
                  <li>PEO: Graduate of the program will specify, design, and develop solutions to meet the requirements of the industry.</li>
                  <li>PEO2: Graduates can able to develop analytical and research mind by adapting innovative ideas in the ever-growing technology through lifelong learning.</li>
                  <li>PEO3: Graduates can demonstrate communication skill, leadership qualities and professional competence for developing start-up's.</li>
                  <li>PEO4: Graduates can acquire technical skills with ethical attitude to develop sustainable solution for global and social needs.</li>
                   </p>
                </ul>
              </div>
              <div className="mission-card">
                <h3 className="mission-title">PROGRAM SPECIFIC OUTCOMES (PSOS)</h3>
                <ul className="mission-list">
                  <p className="about-text">
                  <li>PSO 1: Analyze, design and solve problems in the field of Electrical and Electronics Engineering by applying knowledge acquired from Power Systems, Electrical Machines, Control Systems and Solid State Devices.</li>
                  <li>PSO 2: Apply modern software tools for design, simulation and analysis of Electrical Systems to engage in lifelong learning.</li>
                  <li>PSO 3: Solve ethically and professionally various Electrical Engineering problems in societal and environmental context and communicate efficiently.</li>
                  <li>PSO 4: Ability to implement electrical system design skills for planning, estimating and designing.</li>
                  </p>
                </ul>
              </div>
            </div>
          </div>
        );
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
   case 'Infrastructure':
  return (
    <div className="infrastructure-container">
      {/* Header */}
      <div className="events-header" style={{ marginBottom: '0px', paddingBottom: '0px' }}>
        <h2 style={{ color: '#0b8ed0', marginBottom: '0px', paddingBottom: '0px' }}>INFRASTRUCTURE</h2>
      </div>

      {/* Table */}
      <div className="table-container" style={{ marginTop: '0px', paddingTop: '0px' }}>
        <table className="events-table">
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Facility</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {infrastructureData.map((item, index) => (
              <tr
                key={item.id}
                className={index % 2 === 0 ? 'row-even' : 'row-odd'}
              >
                <td>{item.id}</td>
                <td>{item.facility}</td>
                <td>{item.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  case 'Publications':
  return (
    <div className="publications-container">
      <div className="publications-header">
        <h2 className="publications-title">Publications</h2>
      </div>
      <div className="table-wrapper">
        <table className="publications-table">
          <thead className="table-header">
            <tr>
              <th className="table-th">SL No.</th>
              <th className="table-th">Title of Paper</th>
              <th className="table-th">Name of the Author(s)</th>
              <th className="table-th">Department of the Teacher</th>
              <th className="table-th">Name of Journal/ Book/ Chapters/ Conference</th>
              <th className="table-th">Year of Publication</th>
              <th className="table-th">ISSN Number</th>
              <th className="table-th">DOI</th>
            </tr>
          </thead>
          <tbody>
            {publicationsData.map((publication, index) => (
              <tr key={publication.sl} className={`table-row ${index % 2 === 0 ? 'row-alt' : ''}`}>
                <td className="table-td">{publication.sl}</td>
                <td className="table-td">{publication.title}</td>
                <td className="table-td">{publication.authors}</td>
                <td className="table-td text-center">{publication.department}</td>
                <td className="table-td">{publication.journal}</td>
                <td className="table-td text-center">{publication.year}</td>
                <td className="table-td">{publication.issn}</td>
                <td className="table-td">{publication.doi}</td>
              </tr>
            ))}
          </tbody>
        </table>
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
                Department of Electrcal and Electronics Engineering 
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