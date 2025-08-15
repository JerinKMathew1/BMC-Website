import React, { useState } from 'react';
import { FaUser, FaUsers } from 'react-icons/fa';
import { User, Mail, Phone, MapPin, Calendar, Award, BookOpen, Users, Building, ChevronRight, ExternalLink, GraduationCap, Shield, Heart, Target, ChevronUp, ChevronDown, FileText, Download } from 'lucide-react';
import '../Administration/Administration.css';

const CollegeAdministrationPage = () => {
  const [activeTab, setActiveTab] = useState('governing-body');
  const [expandedMenus, setExpandedMenus] = useState({
    iqac: false,
    committees: false
  });

  const toggleMenu = (menuName) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuName]: !prev[menuName]
    }));
  };

  /* ADMINISTRATION TEAM */

  const administrationTeam = [
    {
      name: "His Holiness Mar Thomas Mathews",
      position: "MANAGING TRUSTEE & PATRON",
      image: "https://res.cloudinary.com/dupfhhrzi/image/upload/v1749494286/Baselius_Marthoma_Mathews_III-3_qxke3j.jpg",
      email: "patron@college.edu",
      phone: "+91-9876543210",
      bio: "His Holiness stands for education with spiritual enlightenment, adhering to the principles of academic integrity, thereby transforming students into technically competent professionals, for a bright and promising future of the society and nation."
    },
    {
      name: "H.G. Yakob Mar Elias Metropolitan",
      position: "METROPOLITAN & MANAGER",
      image: "https://res.cloudinary.com/dupfhhrzi/image/upload/v1749402363/mar-eliyas-photo_qpiaud.jpg",
      email: "manager@college.edu",
      phone: "+91-9876543211",
      bio: "Imparting Education along moral values, ethics and concern for the fellow beings has been the focus of our institution. We believe in raising a generation of students with enthusiasm and passion who serve as responsible leaders focused on identifying human and environmental problems and finding solutions for them."
    },
    {
      name: "Rev. Fr. Thomas Varghese",
      position: "DIRECTOR",
      image: "https://res.cloudinary.com/dupfhhrzi/image/upload/v1749402739/thomasvarghese_myn0vo.jpg",
      email: "director@college.edu",
      phone: "+91-9876543212",
      bio: "Noble as our thoughts- our institution has one of the finest and most efficient administration network in place. We realize the importance of an effective administration in education and our students' results is proof of the pudding. The college has grown by leaps and bounds thanks to the efforts of many individuals and the students."
    },
    {
      name: "Prof. Dr. L. Padma Suresh",
      position: "PRINCIPAL",
      image: "https://res.cloudinary.com/dupfhhrzi/image/upload/v1749492679/principal_image_azivsz.jpg",
      email: "principal@college.edu",
      phone: "+91-9876543213",
      bio: "The college is truly blessed to be under the guidance of Prof. Dr. L. Padma Suresh, M.E, Ph.D (EEE), Ph.D (CSE), MISTE, with his vast experience and knowledge, he is certainly one of our most prized possessions. The College is sure to go places under his able and effective administration."
    }
  ];

  /* GOVERNING BODY */

  const governingBody = [ { name: "His Holiness Mar Thomas Mathews III", position: "Chairman & Patron" },
    { name: "H .G. Yakob Mar Elias Metropolitan", position: "Manager" },
    { name: " H. G. Dr. Joseph Mar Dionysius Metropolitan", position: "Executive Member" },
    { name: "H G Zacharias Mar Aprem Metropolitan", position: "Executive Member" },
    { name: " Very Rev. C. Daniel  Ramban", position: "Executive Member" },
    { name: "Rev. Fr. Thomas Varghese", position: "Director" },
    { name: "Dr. George Varghese Koppara", position: "Executive Member" },
    { name: "Prof D. K John ", position: "Executive Member" },
    { name: "Er. Binu M Issac", position: "Executive Member" },
    { name: "Adv. Philip Mathew", position: "Executive Member" },
    { name: "Prof. Dr. L. Padma Suresh", position: "Principal" },
    { name: "Prof. Oomman Samuel", position: "Ex.Officio" },
    { name: "Prof. Dennise Mathew", position: "Vice Principal" }
    
  ];

  /* DEANS COMMITTEE */
  const admindeans = [
    {
      name: "Rev. Fr. Dr. K.M Koshy Vaidyan, Ph.D",
      position: "DEAN - STUDENT AFFAIRS",
      image: "deans/d1.jpg",

    },
    {
      name: "Prof. Manoj Kumar P V, B.Tech, M.Tech",
      position: "Dean Student Activities",
      image: "deans/d2.jpeg",
    },
    {
      name: "Fr. Abraham Varghese",
      position: "Project Manager",
      image: "deans/d3.jpg",
    },
    {
      name: "Dr. Gouri MS Ph.D",
      position: "IQAC Coordinator",
      image:"deans/d4.jpg",
    },
    {
      name: "Prof. Vishnu Vijayan",
      position: "Dean,Corporate Affairs & Technical Consultancy",
      image: "deans/d5.jpg",
    },
  ];


  /* PHD-HOLDERS */

  const phd_holders = [
    {
      name: "Dr. L. Padma Suresh",
      position: "Principal, Professor CSE",
      image: "frontend\deans\d1.jpg",

    },
    {
      name: "Rev. Fr. Dr. K.M Koshy Vaidyan",
      position: "(Dean - Student Affairs)",
      image: "https://res.cloudinary.com/dupfhhrzi/image/upload/v1749402363/mar-eliyas-photo_qpiaud.jpg",
    },
    {
      name: "Dr. S. H. KrishnaVeni",
      position: "Associate Professor CSE",
      image: "https://res.cloudinary.com/dupfhhrzi/image/upload/v1749402739/thomasvarghese_myn0vo.jpg",
    },
    {
      name: "Dr. Jaya Shankar",
      position: "Associate Professor & Research Coordinator, CSE",
      image: "https://res.cloudinary.com/dupfhhrzi/image/upload/v1749492679/principal_image_azivsz.jpg",
    },
    {
      name: "Dr. Gauri MS Ph.D",
      position: "IQAC Coordinator",
      image: "https://res.cloudinary.com/dupfhhrzi/image/upload/v1749492679/principal_image_azivsz.jpg",
    },
    {
      name: "Dr Anoop Sreekumar R S Ph.D",
      position: "NBA Coordinator, Associate Professor",
      image: "https://res.cloudinary.com/dupfhhrzi/image/upload/v1749492679/principal_image_azivsz.jpg",
    },
    {
      name: "Dr. Zina Ravindran",
      position: "Associate Professor",
      image: "https://res.cloudinary.com/dupfhhrzi/image/upload/v1749492679/principal_image_azivsz.jpg",
    },
    {
      name: "DR. Lekha Kasmir",
      position: "Assistant Professor, MBA",
      image: "https://res.cloudinary.com/dupfhhrzi/image/upload/v1749492679/principal_image_azivsz.jpg",
    },
  ];

  /* ANTIRAGGING COMMITTEE */
  const antiragcommittee = [
    {
      role: "Convener:",
      members: ["Fr. Thomas Varghese, Administrator"],
      roleType: "convener"
    },
    {
      role: "Co-conveners:",
      members: [
        "Dr. L Padma Suresh, Principal",
        "Prof.Oommen Samuel, Vice-Principal"
      ],
      roleType: "co-convener"
    },
    {
      role: "Members:",
      members: [
        "Prof. Priya A Geevarghese, EEE",
        "Prof. Shyma, EEE",
        "Mrs. Geetha G S, AEI"
      ],
      roleType: "member"
    },
    {
      role: "Member from Parent:",
      members: ["Mrs. Lalamma K"],
      roleType: "parent"
    }
  ];

/* Women Cell COMMITTEE */
  const women_cell = [
    {
      role: "Convener:",
      members: ["Fr. Thomas Varghese, Administrator"],
      roleType: "convener"
    },
    {
      role: "Co-conveners:",
      members: [
        "Dr. L Padma Suresh, Principal",
        "Prof.Oommen Samuel, Vice-Principal"
      ],
      roleType: "co-convener"
    },
    {
      role: "Members:",
      members: [
        "Prof. Priya A Geevarghese, EEE",
        "Prof. Shyma, EEE",
        "Mrs. Geetha G S, AEI"
      ],
      roleType: "member"
    },
    {
      role: "Member from Parent:",
      members: ["Mrs. Lalamma K"],
      roleType: "parent"
    }
  ];


  /* SC-ST COMMITTEE */
  const sc_stcommittee = [
    {
      role: "Chair Person:",
      members: ["Mrs. Sarika G, EC"],
      roleType: "convener",
    },
    {
      role: "Members:",
      members: [
        "Mr. Vishnu A R, ME",
        "Mrs. Shyma S, EEE",
        "Mrs. Deepa Rajan S, CS",
        "Mrs. Ms. Jayanthy B, CE"
      ],
      roleType: "member"
    },
  ];


  /* GRIEVANCE COMMITTEE */
  const grievance_committee  = [
    {
      role: "Chair Person:",
      members: ["Mrs. Fernandez Priya Nepolian, AEI"],
      roleType: "convener",
    },
    {
      role: "Members:",
      members: [
        "Fr. Koshy Vaidyan, Guidance & Counseling Centre",
        "Mrs. Sandhya I, Humanities & Science",
        "Mrs. Kavitha V K, CSE",
        "Mrs. Sonia Dathan, EEE",
        "Mr. Vishnu A R, ME",
        "Mr. Mathew P C, ECE",
        "Mrs. Geetha G S, AEI",
        "Mrs. Biji Varghese, Office",
      ],
      roleType: "member"
    },
  ]; 


  /* ANTI-SEXUAL COMMITTEE */
  const antisexual_stcommittee = [
    {
      role: "Chair Person:",
      members: ["Mrs. Sarika G, Assistant Professor"],
      roleType: "convener",
    },
    {
      role: "Members:",
      members: [
        "Mrs. Sangeetha Chandran, Assistant Professor",
        "Mrs. Manju Koshy, Assistant Professor",
        "Mrs. Priya A Geevarghese, Assistant Professor",
      ],
      roleType: "member"
    },
  ];

  
  /* Exam COMMITTEE */
  const exam_committee = [
    {
      role: "Convener:",
      members: ["Sandhya I (H&S), Administrator"],
      roleType: "convener"
    },
    {
      role: "Co-conveners:",
      members: [
        "Nikhil Mohan (ME)",
      ],
      roleType: "co-convener"
    },
    {
      role: "Members:",
      members: [
        "Geetha G S (AE)",
        "Mathew P C (EC)",
        "Rakhil Krishna (CE)"
      ],
      roleType: "member"
    },
  ];


   /* Discipline COMMITTEE */

  // const discipline_committee  = [
  //   {
  //     role: "Chair Person:",
  //     members: ["Mrs. Fernandez Priya Nepolian, AEI"],
  //     roleType: "convener",
  //   },
  //   {
  //     role: "Members:",
  //     members: [
  //       "Fr. Koshy Vaidyan, Guidance & Counseling Centre",
  //       "Mrs. Sandhya I, Humanities & Science",
  //       "Mrs. Kavitha V K, CSE",
  //       "Mrs. Sonia Dathan, EEE",
  //       "Mr. Vishnu A R, ME",
  //       "Mr. Mathew P C, ECE",
  //       "Mrs. Geetha G S, AEI",
  //       "Mrs. Biji Varghese, Office",
  //     ],
  //     roleType: "member"
  //   },
  // ]; 


  /* Discipline COMMITTEE */

  const placement_committee = [
    {
      role: "Training and Placement Officer:",
      members: ["Mr. Manoj Kumar P V, ECE"],
      roleType: "convener"
    },
    {
      role: "Placement coordinator:",
      members: [
        "Mrs. Anu Varghese, EEE",
        "Mrs. Neethu Lakshmi, ECE"
      ],
      roleType: "co-convener"
    },
    {
      role: "Department Placement coordinator:",
      members: [
        "Mr. Vishnu Vijayan, CE",
        "Mrs. Jiji S, CE",
        "Mr. Abraham Sam Thomas, ME",
        "Mrs. Priya Geevarghese, EEE",
        "Mrs. Princy Sera Rajan, ECE",
        "Rev. Fr. Aby Raju, AEI",
        "Mrs. Sameena, AEI",
        "Mr. Jayakrishnan, CSE"
      ],
      roleType: "member"
    },
  ];

  /* Library COMMITTEE */
  const library_committee = [
    {
      role: "Chair Person:",
      members: ["Ms. Divya Shaji, Asst Prof, CE"],
      roleType: "convener"
    },
    {
      role: "Co-convener:",
      members: [
        "Mrs. Chinnu U S, Asst Prof, EEE",
      ],
      roleType: "co-convener"
    },
    {
      role: "Members:",
      members: [
        "Mrs. Asha Mariam Jacob, Asst Prof, AEI",
        "Mr. Mathew P C, Asst Prof, ECE",
        "Mrs. Kavitha V K, Asst Prof, CSE",
        "Mr. Vishnu A R, Asst Prof, ME",
        "Mrs. Siny George, Asst Prof, H&S",
        "Mrs. Manju Koshy, Asst Prof, H&S",
        "Mr. Anandhu Dileep, Student, ME"
      ],
      roleType: "member"
    },
  ];

  /* Alumni COMMITTEE */
  const alumni_committee = [
    {
      role: "President:",
      members: ["Dr. L. Padma Suresh, Principal"],
      roleType: "convener"
    },
    {
      role: "Secretary:",
      members: [
        "Ms. Darsana S Babu, Assistant Professor",
      ],
      roleType: "co-convener"
    },
    {
      role: "Treasurer:",
      members: [
        "Mrs Stephie Sara Philipose, Assistant Professor",
      ],
      roleType: "co-convener"
    },
    {
      role: "Executive Members:",
      members: [
        "Mr. Abraham Sam Thomas, Assistant Professor",
        "Mr. Rakhil Krishna, Assistant Professor",
        "Mrs. Sameena S, Assistant Professor",
        "Mrs. Karthika, Assistant Professor",
      ],
      roleType: "member"
    },
  ];

    
  const objectives = [
    {
      title: "To Ensure Quality Enhancement:",
      description: "IQAC aims to establish a culture of continuous improvement in academic and administrative processes by adopting innovative practices and aligning them with global engineering education standards."
    },
    {
      title: "To Foster Excellence:", 
      description: "It seeks to enhance institutional performance by promoting research, industry collaboration, and holistic development of students, ensuring they are well-prepared to meet societal and technological challenges."
    },
    
  ];

  const vision = [
    {
      title: "To Promote Quality Standards:",
      description: "Establish and sustain high-quality standards in teaching, learning, and evaluation to meet global benchmarks."
    },
    {
      title: "To Encourage Innovation and Research:", 
      description: "Foster a research-driven ecosystem that promotes creativity, problem-solving, and technological advancements."
    },
    {
      title: "To Ensure Stakeholder Engagement:", 
      description: "Actively involve students, faculty, alumni, industry, and other stakeholders in institutional development and decision-making."
    },
    {
      title: "To Institutionalize Best Practices:", 
      description: "Identify, document, and institutionalize innovative practices to ensure continuous improvement across all processes."
    },
    {
      title: "To Focus on Holistic Development:", 
      description: "Facilitate the overall growth of students by integrating skill development, ethical values, and professional competency."
    },
    {
      title: "To Support Sustainability:", 
      description: "Advocate environmentally sustainable practices in campus operations and curriculum design to contribute to global sustainability goals."
    },
    {
      title: "To Facilitate Accreditation and Quality Assurance:", 
      description: "Align the institution’s goals with national and international accreditation standards to achieve and maintain institutional credibility."
    },
    
  ];


  const iqac_members = [
    {
      role: "Member From Management:",
      members: ["Fr.Thomas Varghese, Director"],
      roleType: "convener"
    },
    {
      role: "Chairperson:",
      members: ["Dr.L.Padmasuresh, Principal"],
      roleType: "convener"
    },
    {
      role: "Coordinator of the IQAC:",
      members: ["Dr.Gouri M.S, Associate Professor, CSE"],
      roleType: "convener"
    },
    {
      role: "Members:",
      members: [
        "Dr.Anoop Sreekumar, Associate Professor, CSE",
        "Ms.Princy Sera Rajan, Assistant Professor, ECE",
        "Ms.Betzy Babu, Assistant Professor, CE",
        "Mrs.Shyma S, Assistant Professor, EEE",
        "Ms.Asha, Assistant Professor, ME",
        "Ms.Preethi B, Assistant Professor, AI",
        "Ms.Lekha Kasmir, Assistant Professor, MBA",
      ],
      roleType: "member"
    },
    {
      role: "Senior Administrative Officer:",
      members: ["Mr.Kunjumon M, Administrative Assistant (Academic)"],
      roleType: "convener"
    },
    {
      role: "Administrative Officer:",
      members: ["Alexander P, Accountant"],
      roleType: "convener"
    },
    {
      role: "Nominee From Local Society:",
      members: ["Abhimanyu M, S6 CSE"],
      roleType: "convener"
    },
    {
      role: "Nominee from Alumni",
      members: ["Ms.Darsana Babu, Assistant Professor, ECE"],
      roleType: "convener"
    },
    {
      role: "	Nominee from Industrialists",
      members: ["Mr.Ajith B, Managing Director, QETCOS Ltd"],
      roleType: "convener"
    },
  ];

  const reports = [
    { year: '2022-2023', status: 'Latest', type: 'latest' },
    { year: '2021-2022', status: 'Available', type: 'available' },
    { year: '2020-2021', status: 'Available', type: 'archive' }
  ];

  // Define handler functions
  const handleReportClick = (year) => {
    console.log(`Accessing ${year} report`);
    // Implement your download/navigation logic here
  };

  const handleDownload = (year, e) => {
    e.stopPropagation();
    console.log(`Downloading ${year} report`);
    // Implement download logic here
  };

  const committees = [
    { name: "Anti-ragging Committee", head: "Dr. Sarah Wilson" },
    { name: "Women Cell", head: "Prof. Mary Thomas" },
    { name: "SC/ST Committee", head: "Dr. Michael Johnson" },
    { name: "Grievance Redressal Committee", head: "Dr. James Rodriguez" },
    { name: "Anti-sexual Harassment Committee", head: "Prof. Lisa Anderson" },
    { name: "Exam Cell", head: "Dr. Robert Chen" },
    { name: "Discipline Committee", head: "Rev. Fr. Thomas Varghese" },
    { name: "Career Guidance and Placement Unit", head: "Dr. Emily Davis" },
    { name: "Student Welfare Committee", head: "Prof. David Martinez" },
    { name: "Library Council", head: "Dr. Rachel Green" },
    { name: "Counselling Cell", head: "Dr. Alex Kumar" },
    { name: "Alumni Association", head: "Prof. Maria Santos" },
    { name: "Online Grievance Redressal Portal", head: "Dr. Tech Support" }
  ];

  const rightmenuItems = [
    { id: 'governing-body', label: 'Governing Body', icon: Shield },
    { id: 'our-team', label: 'Our Team', icon: Users },
    { id: 'directors-message', label: "Director's Message", icon: User },
    { id: 'principals-message', label: "Principal's Message", icon: GraduationCap },
    { id: 'deans', label: 'Deans', icon: Award },
    { id: 'organogram', label: 'Organogram', icon: Building },
    { id: 'phd-holders', label: 'Ph.D Holders', icon: GraduationCap },
    {
      id: 'iqac',
      label: 'IQAC',
      icon: Shield,
      hasDropdown: true,
      subItems: [
        { id: 'iqac-objectives', label: 'OBJECTIVES' },
        { id: 'iqac-vision', label: 'Vision' },
        { id: 'iqac-functions', label: 'FUNCTIONS & BENEFITS' },
        { id: 'iqac-policies', label: 'QUALITY POLICIES' },
        { id: 'iqac-aqar', label: 'AQAR REPORT' },
        { id: 'iqac-members', label: 'IQAC Members' }
      ]
    },
    {
      id: 'committees',
      label: 'Committees & Cell',
      icon: Users,
      hasDropdown: true,
      subItems: [
        { id: 'anti-ragging', label: 'Anti-ragging Committee' },
        { id: 'women-cell', label: 'Women Cell' },
        { id: 'sc-st', label: 'SC/ST Committee' },
        { id: 'grievance', label: 'Grievance Redressal Committee' },
        { id: 'anti-harassment', label: 'Anti-sexual Harassment Committee' },
        { id: 'exam-cell', label: 'Exam Cell' },
        { id: 'discipline', label: 'Discipline Committee' },
        { id: 'placement', label: 'Career Guidance and Placement Unit' },
        { id: 'student-welfare', label: 'Student Welfare Committee' },
        { id: 'library-council', label: 'Library Council' },
        { id: 'counselling', label: 'Counselling Cell' },
        { id: 'alumni', label: 'Alumni Association' },
        { id: 'online-grievance', label: 'Online Grievance Redressal Portal' }
      ]
    }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'our-team':
        return (
          <div className="adcontent-section">
            <div className="adsection-header">
              <h2>Our Team</h2>
              <p>Meet our dedicated leadership team committed to excellence in education</p>
            </div>
            
            <div className="adteam-grid">
              {administrationTeam.map((member, index) => (
                <div key={index} className="team-member">
                  <div className="member-image">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className="member-info">
                    <h3 className="member-name">{member.name}</h3>
                    <p className="member-position">{member.position}</p>
                    <p className="member-bio">{member.bio}</p>
                    <div className="contact-info">
                      <div className="contact-item">
                        <Mail size={16} />
                        <span>{member.email}</span>
                      </div>
                      <div className="contact-item">
                        <Phone size={16} />
                        <span>{member.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'governing-body':
        return (
          <div className="adcontent-section">
            <div className="adsection-header">
              <h2>Governing Body</h2>
              <p>The distinguished members who guide our institution</p>
            </div>
            <div className="governing-grid">
              {governingBody.map((member, index) => (
                <div key={index} className="adgoverning-member">
                  <div className="governing-avatar">
                    <User size={24} />
                  </div>
                  <div className="governing-info">
                    <h4 className="governing-name">{member.name}</h4>
                    <p className="governing-position">{member.position}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'organogram':
        return (
          <div className="org-chart-container">
            <div className="org-chart">
              {/* Level 1 - Principal */}
              <div className="level level-1">
                <div className="position principal">
                  <div className="position-title">Principal</div>
                </div>
              </div>

              {/* Level 2 - Vice Principals */}
              <div className="level level-2">
                <div className="position vp academic">
                  <div className="position-title">Academic</div>
                  <div className="position-subtitle">Vice Principal</div>
                </div>
                <div className="position vp dean">
                  <div className="position-title">Dean</div>
                </div>
                <div className="position vp discipline">
                  <div className="position-title">Discipline</div>
                  <div className="position-subtitle">Vice Principal</div>
                </div>
                <div className="position vp administrative">
                  <div className="position-title">Administrative</div>
                </div>
                <div className="position vp library">
                  <div className="position-title">Library</div>
                </div>
              </div>

              {/* Level 3 - Department Heads */}
              <div className="level level-3">
                <div className="department-group">
                  <div className="position dept-head">
                    <div className="position-title">HODs</div>
                  </div>
                  <div className="position dept-head">
                    <div className="position-title">Academic</div>
                  </div>
                  <div className="position dept-head">
                    <div className="position-title">Quality Assurance</div>
                  </div>
                  <div className="position dept-head">
                    <div className="position-title">Guidance Counseling</div>
                  </div>
                </div>
                
                <div className="department-group">
                  <div className="position dept-head">
                    <div className="position-title">Student Affairs</div>
                  </div>
                  <div className="position dept-head">
                    <div className="position-title">Accounts</div>
                  </div>
                  <div className="position dept-head">
                    <div className="position-title">Administrative</div>
                  </div>
                </div>
                
                <div className="department-group">
                  <div className="position dept-head">
                    <div className="position-title">Librarian</div>
                  </div>
                </div>
              </div>

              {/* Level 4 - Staff */}
              <div className="level level-4">
                <div className="staff-group">
                  <div className="position staff">
                    <div className="position-title">Faculty Members</div>
                  </div>
                  <div className="position staff">
                    <div className="position-title">Technical Staff</div>
                  </div>
                  <div className="position staff">
                    <div className="position-title">Non Teaching Staff Members</div>
                  </div>
                  <div className="position staff">
                    <div className="position-title">Professional Secretaries</div>
                  </div>
                </div>
                
                <div className="staff-group">
                  <div className="position staff">
                    <div className="position-title">Training & Placement Officer</div>
                  </div>
                  <div className="position staff">
                    <div className="position-title">Training & Placement Staff</div>
                  </div>
                </div>
                
                <div className="staff-group">
                  <div className="position staff">
                    <div className="position-title">Finance Officer</div>
                  </div>
                  <div className="position staff">
                    <div className="position-title">Office Staff</div>
                  </div>
                  <div className="position staff">
                    <div className="position-title">Accounts Staff</div>
                  </div>
                </div>
                
                <div className="staff-group">
                  <div className="position staff">
                    <div className="position-title">Office Staff</div>
                  </div>
                  <div className="position staff">
                    <div className="position-title">Security Staff</div>
                  </div>
                  <div className="position staff">
                    <div className="position-title">Hostel Staff</div>
                  </div>
                  <div className="position staff">
                    <div className="position-title">Transportation Staff</div>
                  </div>
                </div>
                
                <div className="staff-group">
                  <div className="position staff">
                    <div className="position-title">Library Staff</div>
                  </div>
                </div>
              </div>

              {/* Level 5 - Bottom Level */}
              <div className="level level-5">
                <div className="position bottom-level">
                  <div className="position-title">Alumni Association</div>
                </div>
                <div className="position bottom-level">
                  <div className="position-title">Technical Education</div>
                </div>
                <div className="position bottom-level">
                  <div className="position-title">NSS Unit</div>
                </div>
                <div className="position bottom-level">
                  <div className="position-title">Placement Cell</div>
                </div>
                <div className="position bottom-level">
                  <div className="position-title">Social Work</div>
                </div>
              </div>
            </div>
          </div>
        );


      case 'directors-message':
      
          return (
            <section className="administration-message">
              <div className="administration-container">
                <div className="administrationcontent-wrapper">
                  <div className="administrationheader-section">
                    <h2 className="section-title">Director's Message</h2>
                    <div className="title-underline"></div>
                  </div>
                  
                  <div className="administrationmessage-content">
                    <div className="administration-image">
                      <img 
                        src="/administration/director.jpg" 
                        alt="Director" 
                        className="administration-photo"
                      />
                      <div className="administrationimage-overlay"></div>
                    </div>
                    
                    <div className="message-text">
                      <div className="quote-mark">"</div>
                      <p className="message-paragraph">
                        Welcome to our esteemed institution, where excellence in education meets innovation and tradition. 
                        As we continue our journey of academic excellence, we remain committed to nurturing young minds 
                        and preparing them for the challenges of tomorrow.
                      </p>
                      <p className="message-paragraph">
                        Our college stands as a beacon of knowledge, fostering an environment where students can explore, 
                        learn, and grow into responsible global citizens. We believe in holistic development that encompasses 
                        not just academic prowess but also character building and leadership skills.
                      </p>
                      <p className="message-paragraph">
                        Together, we shall continue to reach new heights of achievement and make our mark in the world 
                        of higher education. I invite you to be part of this extraordinary journey.
                      </p>
                      
                      <div className="administrationsignature-section">
                        <div className="administrationsignature-line"></div>
                        <div className="administrationdirector-details">
                          <h4 className="administrationdirector-name">Rev. Fr. Thomas Varghese</h4>
                          <p className="director-title">Director</p>
                          <p className="college-name">Baselios Mathews II College of Engineering</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );

      case 'principals-message':
      
          return (
            <section className="administration-message">
              <div className="administration-container">
                <div className="administrationcontent-wrapper">
                  <div className="administrationheader-section">
                    <h2 className="section-title">Principal's Message</h2>
                    <div className="title-underline"></div>
                  </div>
                  
                  <div className="administrationmessage-content">
                    <div className="administration-image">
                      <img 
                        src="https://res.cloudinary.com/dupfhhrzi/image/upload/v1749492679/principal_image_azivsz.jpg" 
                        alt="Director" 
                        className="administration-photo"
                      />
                      <div className="administrationimage-overlay"></div>
                    </div>
                    
                    <div className="message-text">
                      <div className="quote-mark">"</div>
                      <p className="message-paragraph">
                        Let you empower yourself with the Wings of Knowledge and Power of Innovation and with this Empowerment imbibe an attitude akin to a positive and proactive thinking, an eagerness to serve and excel in your chosen domain of activity throughout your lifetime. Students should always think and review; discover the cause and effect of every happening, and they should not surrender or become a slave to youthful fancies and indulgences.
                      </p>
                      <p className="message-paragraph">
                       The special emphasis on the academic activities concentrates on helping the students to gain an excellent theoretical knowledge base and in the development of skills to implement them. We are constantly reviewing our set up to update and improve while making sure that students gain thinking skills, analytical frameworks, entrepreneurial skills, interpersonal and communication skills.
                      </p>
                      <p className="message-paragraph">
                        The aim of the Management and Faculty who are committed to continually improve and deliver competitive quality technical education to the utmost satisfaction of students, their parents and the potential employers. The evolution of the institute over the past decade has witnessed strong blend of state-of-the-art infrastructure and intricately intertwined human resource committed to provide professional education with thrust on creativity and innovation.
                      </p>
                      
                      <div className="administrationsignature-section">
                        <div className="administrationsignature-line"></div>
                        <div className="administrationdirector-details">
                          <h4 className="administrationdirector-name"></h4>
                          <p className="director-title">Principal</p>
                          <p className="college-name">Baselios Mathews II College of Engineering</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );


        case 'deans':
          return (
            <div className="adcontent-section">
              <div className="adsection-header">
                <h2>Our Team</h2>
                <p>Meet our dedicated leadership team committed to excellence in education</p>
              </div>
              
              <div className="adteam-grid">
                {admindeans.map((member, index) => (
                  <div key={index} className="team-member">
                    <div className="member-image">
                      <img src={member.image} alt={member.name} />
                    </div>
                    <div className="member-info">
                      <h3 className="member-name">{member.name}</h3>
                      <p className="member-position">{member.position}</p>
                      <p className="member-bio">{member.bio}</p>  
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );

      case 'phd-holders':
          return (
            <div className="adcontent-section">
              <div className="adsection-header">
                <h2>Our Ph.D Holders</h2>
                <p>Meet our dedicated leadership team committed to excellence in education</p>
              </div>
              
              <div className="adteam-grid">
                {phd_holders.map((member, index) => (
                  <div key={index} className="team-member">
                    <div className="member-image">
                      <img src={member.image} alt={member.name} />
                    </div>
                    <div className="member-info">
                      <h3 className="member-name">{member.name}</h3>
                      <p className="member-position">{member.position}</p>
                      <p className="member-bio">{member.bio}</p>  
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );

      case "anti-ragging":
         return (
            <div className="adcontent-section">
              {/* Header */}
              <div className="adsection-header">
                
                  
                  <h2>Antiragging Committee</h2>
                
              </div>

              {/* Description */}
              <div className="committee-description">
                <p>
                  An Antiragging committee is constituted. The objective of the committee is the prohibition of 
                  ragging in any form inside or outside the college campus.
                </p>
              </div>

              {/* Committee Table */}
              <div className="table-container">
                <table className="committee-table">
                  <tbody>
                    {antiragcommittee.map((item, index) => (
                      <tr key={index} className={`table-row ${index % 2 === 0 ? 'row-even' : 'row-odd'}`}>
                        {/* Role Column */}
                        <td className="role-column">
                          <div className="role-content">
                            <span className={`role-icon ${item.roleType}`}>
                              {item.roleType === 'convener' && <FaUser />}
                              {item.roleType === 'co-convener' && <FaUsers />}
                              {item.roleType === 'member' && <FaUsers />}
                              {item.roleType === 'parent' && <FaUser />}
                            </span>
                            <span className="role-text">{item.role}</span>
                          </div>
                        </td>
                        
                        {/* Members Column */}
                        <td className="members-column">
                          <div className="members-list">
                            {item.members.map((member, memberIndex) => (
                              <div key={memberIndex} className="member-item">
                                <div className={`member-dot ${item.roleType}`}></div>
                                <span className="member-name">{member}</span>
                              </div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ); 
          
      // case "women-cell":
      //    return (
      //       <div className="adcontent-section">
      //         {/* Header */}
      //         <div className="adsection-header">
                
                  
      //             <h2>Antiragging Committee</h2>
                
      //         </div>

      //         {/* Description */}
      //         <div className="committee-description">
      //           <p>
      //             An Antiragging committee is constituted. The objective of the committee is the prohibition of 
      //             ragging in any form inside or outside the college campus.
      //           </p>
      //         </div>

      //         {/* Committee Table */}
      //         <div className="table-container">
      //           <table className="committee-table">
      //             <tbody>
      //               {women_cell.map((item, index) => (
      //                 <tr key={index} className={`table-row ${index % 2 === 0 ? 'row-even' : 'row-odd'}`}>
      //                   {/* Role Column */}
      //                   <td className="role-column">
      //                     <div className="role-content">
      //                       <span className={`role-icon ${item.roleType}`}>
      //                         {item.roleType === 'convener' && <FaUser />}
      //                         {item.roleType === 'co-convener' && <FaUsers />}
      //                         {item.roleType === 'member' && <FaUsers />}
      //                         {item.roleType === 'parent' && <FaUser />}
      //                       </span>
      //                       <span className="role-text">{item.role}</span>
      //                     </div>
      //                   </td>
                        
      //                   {/* Members Column */}
      //                   <td className="members-column">
      //                     <div className="members-list">
      //                       {item.members.map((member, memberIndex) => (
      //                         <div key={memberIndex} className="member-item">
      //                           <div className={`member-dot ${item.roleType}`}></div>
      //                           <span className="member-name">{member}</span>
      //                         </div>
      //                       ))}
      //                     </div>
      //                   </td>
      //                 </tr>
      //               ))}
      //             </tbody>
      //           </table>
      //         </div>
      //       </div>
      //     );

      
      case "sc-st":
        return (
          <div className="adcontent-section">
                {/* Header */}
                <div className="adsection-header">
                  
                    
                    <h2>SC-ST Committee</h2>
                  
                </div>

                {/* Description */}
                <div className="committee-description">
                  <p>
                    The SC-ST Committee of the college is reconstituted with the following members
                  </p>
                </div>

                {/* Committee Table */}
                <div className="table-container">
                  <table className="committee-table">
                    <tbody>
                      {sc_stcommittee.map((item, index) => (
                        <tr key={index} className={`table-row ${index % 2 === 0 ? 'row-even' : 'row-odd'}`}>
                          {/* Role Column */}
                          <td className="role-column">
                            <div className="role-content">
                              <span className={`role-icon ${item.roleType}`}>
                                {item.roleType === 'convener' && <FaUser />}
                                {item.roleType === 'co-convener' && <FaUsers />}
                                {item.roleType === 'member' && <FaUsers />}
                                {item.roleType === 'parent' && <FaUser />}
                              </span>
                              <span className="role-text">{item.role}</span>
                            </div>
                          </td>
                          
                          {/* Members Column */}
                          <td className="members-column">
                            <div className="members-list">
                              {item.members.map((member, memberIndex) => (
                                <div key={memberIndex} className="member-item">
                                  <div className={`member-dot ${item.roleType}`}></div>
                                  <span className="member-name">{member}</span>
                                </div>
                              ))}
                            </div>
                          </td>

                          
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );

      case "grievance":
          return (
              <div className="adcontent-section">
                {/* Header */}
                <div className="adsection-header">
                  
                    
                    <h2>Grievance Redressal Committee</h2>
                  
                </div>

                {/* Description */}
                <div className="committee-description">
                  <p>
                    The Student Grievance Redressal Committee of the college is reconstituted with the following members.
                  </p>
                </div>

                {/* Committee Table */}
                <div className="table-container">
                  <table className="committee-table">
                    <tbody>
                      {grievance_committee.map((item, index) => (
                        <tr key={index} className={`table-row ${index % 2 === 0 ? 'row-even' : 'row-odd'}`}>
                          {/* Role Column */}
                          <td className="role-column">
                            <div className="role-content">
                              <span className={`role-icon ${item.roleType}`}>
                                {item.roleType === 'convener' && <FaUser />}
                                {item.roleType === 'co-convener' && <FaUsers />}
                                {item.roleType === 'member' && <FaUsers />}
                                {item.roleType === 'parent' && <FaUser />}
                              </span>
                              <span className="role-text">{item.role}</span>
                            </div>
                          </td>
                          
                          {/* Members Column */}
                          <td className="members-column">
                            <div className="members-list">
                              {item.members.map((member, memberIndex) => (
                                <div key={memberIndex} className="member-item">
                                  <div className={`member-dot ${item.roleType}`}></div>
                                  <span className="member-name">{member}</span>
                                </div>
                              ))}
                            </div>
                          </td>

                          
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );

      case "anti-harassment":
          return (
              <div className="adcontent-section">
                {/* Header */}
                <div className="adsection-header">
                   <h2>Anti-sexual harassment committee</h2>
                </div>

                {/* Description */}
                {/* <div className="committee-description">
                  <p>
                    The Student Grievance Redressal Committee of the college is reconstituted with the following members.
                  </p>
                </div> */}

                {/* Committee Table */}
                <div className="table-container">
                  <table className="committee-table">
                    <tbody>
                      {antisexual_stcommittee.map((item, index) => (
                        <tr key={index} className={`table-row ${index % 2 === 0 ? 'row-even' : 'row-odd'}`}>
                          {/* Role Column */}
                          <td className="role-column">
                            <div className="role-content">
                              <span className={`role-icon ${item.roleType}`}>
                                {item.roleType === 'convener' && <FaUser />}
                                {item.roleType === 'co-convener' && <FaUsers />}
                                {item.roleType === 'member' && <FaUsers />}
                                {item.roleType === 'parent' && <FaUser />}
                              </span>
                              <span className="role-text">{item.role}</span>
                            </div>
                          </td>
                          
                          {/* Members Column */}
                          <td className="members-column">
                            <div className="members-list">
                              {item.members.map((member, memberIndex) => (
                                <div key={memberIndex} className="member-item">
                                  <div className={`member-dot ${item.roleType}`}></div>
                                  <span className="member-name">{member}</span>
                                </div>
                              ))}
                            </div>
                          </td>

                          
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );

      case "exam-cell":
          return (
              <div className="adcontent-section">
                {/* Header */}
                <div className="adsection-header">
                   <h2>Exam Cell</h2>
                </div>

                {/* Description */}
                {/* <div className="committee-description">
                  <p>
                    The Student Grievance Redressal Committee of the college is reconstituted with the following members.
                  </p>
                </div> */}

                {/* Committee Table */}
                <div className="table-container">
                  <table className="committee-table">
                    <tbody>
                      {exam_committee.map((item, index) => (
                        <tr key={index} className={`table-row ${index % 2 === 0 ? 'row-even' : 'row-odd'}`}>
                          {/* Role Column */}
                          <td className="role-column">
                            <div className="role-content">
                              <span className={`role-icon ${item.roleType}`}>
                                {item.roleType === 'convener' && <FaUser />}
                                {item.roleType === 'co-convener' && <FaUsers />}
                                {item.roleType === 'member' && <FaUsers />}
                                
                              </span>
                              <span className="role-text">{item.role}</span>
                            </div>
                          </td>
                          
                          {/* Members Column */}
                          <td className="members-column">
                            <div className="members-list">
                              {item.members.map((member, memberIndex) => (
                                <div key={memberIndex} className="member-item">
                                  <div className={`member-dot ${item.roleType}`}></div>
                                  <span className="member-name">{member}</span>
                                </div>
                              ))}
                            </div>
                          </td>

                          
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );


      // case "discipline":
      //     return (
      //         <div className="adcontent-section">
      //           {/* Header */}
      //           <div className="adsection-header">
      //              <h2>Exam Cell</h2>
      //           </div>

      //           {/* Description */}
      //           {/* <div className="committee-description">
      //             <p>
      //               The Student Grievance Redressal Committee of the college is reconstituted with the following members.
      //             </p>
      //           </div> */}

      //           {/* Committee Table */}
      //           <div className="table-container">
      //             <table className="committee-table">
      //               <tbody>
      //                 {discipline_committee.map((item, index) => (
      //                   <tr key={index} className={`table-row ${index % 2 === 0 ? 'row-even' : 'row-odd'}`}>
      //                     {/* Role Column */}
      //                     <td className="role-column">
      //                       <div className="role-content">
      //                         <span className={`role-icon ${item.roleType}`}>
      //                           {item.roleType === 'convener' && <FaUser />}
      //                           {item.roleType === 'co-convener' && <FaUsers />}
      //                           {item.roleType === 'member' && <FaUsers />}
                                
      //                         </span>
      //                         <span className="role-text">{item.role}</span>
      //                       </div>
      //                     </td>
                          
      //                     {/* Members Column */}
      //                     <td className="members-column">
      //                       <div className="members-list">
      //                         {item.members.map((member, memberIndex) => (
      //                           <div key={memberIndex} className="member-item">
      //                             <div className={`member-dot ${item.roleType}`}></div>
      //                             <span className="member-name">{member}</span>
      //                           </div>
      //                         ))}
      //                       </div>
      //                     </td>

                          
      //                   </tr>
      //                 ))}
      //               </tbody>
      //             </table>
      //           </div>
      //         </div>
      //       );

    
      case "placement":
          return (
              <div className="adcontent-section">
                {/* Header */}
                <div className="adsection-header">
                   <h2>Career Guidance and Placement Unit</h2>
                </div>

                {/* Description */}
                <div className="committee-description">
                  <p>
                    The Career Guidance and Placement Unit of the college are reconstituted with the following members.
                  </p>
                </div>

                {/* Committee Table */}
                <div className="table-container">
                  <table className="committee-table">
                    <tbody>
                      {placement_committee.map((item, index) => (
                        <tr key={index} className={`table-row ${index % 2 === 0 ? 'row-even' : 'row-odd'}`}>
                          {/* Role Column */}
                          <td className="role-column">
                            <div className="role-content">
                              <span className={`role-icon ${item.roleType}`}>
                                {item.roleType === 'convener' && <FaUser />}
                                {item.roleType === 'co-convener' && <FaUsers />}
                                {item.roleType === 'member' && <FaUsers />}
                                
                              </span>
                              <span className="role-text">{item.role}</span>
                            </div>
                          </td>
                          
                          {/* Members Column */}
                          <td className="members-column">
                            <div className="members-list">
                              {item.members.map((member, memberIndex) => (
                                <div key={memberIndex} className="member-item">
                                  <div className={`member-dot ${item.roleType}`}></div>
                                  <span className="member-name">{member}</span>
                                </div>
                              ))}
                            </div>
                          </td>

                          
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );

      case "library-council":
          return (
              <div className="adcontent-section">
                {/* Header */}
                <div className="adsection-header">
                   <h2>Library Council</h2>
                </div>

                {/* Description */}
                <div className="committee-description">
                  <p>
                    The Library Committee of the college is reconstituted with the following members.
                  </p>
                </div>

                {/* Committee Table */}
                <div className="table-container">
                  <table className="committee-table">
                    <tbody>
                      {library_committee.map((item, index) => (
                        <tr key={index} className={`table-row ${index % 2 === 0 ? 'row-even' : 'row-odd'}`}>
                          {/* Role Column */}
                          <td className="role-column">
                            <div className="role-content">
                              <span className={`role-icon ${item.roleType}`}>
                                {item.roleType === 'convener' && <FaUser />}
                                {item.roleType === 'co-convener' && <FaUsers />}
                                {item.roleType === 'member' && <FaUsers />}
                                
                              </span>
                              <span className="role-text">{item.role}</span>
                            </div>
                          </td>
                          
                          {/* Members Column */}
                          <td className="members-column">
                            <div className="members-list">
                              {item.members.map((member, memberIndex) => (
                                <div key={memberIndex} className="member-item">
                                  <div className={`member-dot ${item.roleType}`}></div>
                                  <span className="member-name">{member}</span>
                                </div>
                              ))}
                            </div>
                          </td>

                          
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );

      case "alumni":
          return (
              <div className="adcontent-section">
                {/* Header */}
                <div className="adsection-header">
                   <h2>Alumni Association Committee</h2>
                </div>

                {/* Description */}
                <div className="committee-description">
                  <p>
                    It is hereby ordered that Alumni Association of BMCE, Sasthamcotta will function with reconstituted office bearers hereafter.
                  </p>
                </div>

                {/* Committee Table */}
                <div className="table-container">
                  <table className="committee-table">
                    <tbody>
                      {alumni_committee.map((item, index) => (
                        <tr key={index} className={`table-row ${index % 2 === 0 ? 'row-even' : 'row-odd'}`}>
                          {/* Role Column */}
                          <td className="role-column">
                            <div className="role-content">
                              <span className={`role-icon ${item.roleType}`}>
                                {item.roleType === 'convener' && <FaUser />}
                                {item.roleType === 'co-convener' && <FaUsers />}
                                {item.roleType === 'member' && <FaUsers />}
                                
                              </span>
                              <span className="role-text">{item.role}</span>
                            </div>
                          </td>
                          
                          {/* Members Column */}
                          <td className="members-column">
                            <div className="members-list">
                              {item.members.map((member, memberIndex) => (
                                <div key={memberIndex} className="member-item">
                                  <div className={`member-dot ${item.roleType}`}></div>
                                  <span className="member-name">{member}</span>
                                </div>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );



      case 'iqac-objectives':
        return (
          <div className="iqac-container">
            <div className="iqac-content">
              {/* Header Section */}
              <div className="iqac-header">
                <div className="iqac-title-banner">
                  <h1>Internal Quality Assurance Cell (IQAC)</h1>
                </div>
                <h2 className="repiqac-main-title">Objectives of IQAC</h2>
                <div className="iqac-divider"></div>
                <p className="iqac-main-aim">The main aim of IQAC</p>
              </div>

              {/* Objectives List */}
              <div className="iqac-objectives-list">
                {objectives.map((objective, index) => (
                  <div key={index} className="iqac-objective-item">
                    <div className="iqac-objective-content">
                      <div className="iqac-objective-icon">
                        <Target size={24} />
                      </div>
                      <div className="iqac-objective-text">
                        <h3 className="iqac-objective-title">
                          {objective.title}
                        </h3>
                        <p className="iqac-objective-description">
                          {objective.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'iqac-vision':
        return (
          <div className="iqac-container">
            <div className="iqac-content">
              {/* Header Section */}
              <div className="iqac-header">
                <div className="iqac-title-banner">
                  <h1>Internal Quality Assurance Cell (IQAC)</h1>
                </div>
                <h2 className="iqac-main-title">Vision of IQAC</h2>
                <div className="iqac-divider"></div>
                <p className="iqac-main-aim">"To foster a culture of excellence by ensuring continuous quality enhancement in academics, research, and administration, thereby preparing socially responsible and globally competent engineers."</p>
              </div>

              {/* Objectives List */}
              <div className="iqac-objectives-list">
                {vision.map((objective, index) => (
                  <div key={index} className="iqac-objective-item">
                    <div className="iqac-objective-content">
                      <div className="iqac-objective-icon">
                        <Target size={24} />
                      </div>
                      <div className="iqac-objective-text">
                        <h3 className="iqac-objective-title">
                          {objective.title}
                        </h3>
                        <p className="iqac-objective-description">
                          {objective.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'iqac-functions':
        return (
          <div className="iqacfun-container">
            {/* Header */}
            <div className="iqacfun-header">
              <h1 className="iqacfun-title">Internal Quality Assurance Cell (IQAC)</h1>
            </div>

            {/* IQAC Functions & Benefits Section */}
            <div className="iqacfun-content">
              <h2 className="iqacfunsection-title">IQAC Functions & Benefits</h2>
              <p className="iqacfunintro-text">
                Functions expected of the <strong>Internal Quality Assurance Cell (IQAC)</strong>:
              </p>
              
              <ul className="iqacfunfunctions-list">
                <li>Establishing benchmarks for academic, administrative, and research activities to ensure consistent quality enhancement.</li>
                <li>Encouraging the adoption of innovative teaching methods, including ICT tools, experiential learning, and outcome-based education (OBE).</li>
                <li>Conducting workshops, seminars etc for skill enhancement and capacity building.</li>
                <li>Establishing a robust system to collect and analyze feedback from students, faculty, alumni, and other stakeholders to identify areas for improvement.</li>
                <li>Encouraging faculty and students to participate in research activities, and industry collaboration to foster innovation and technology development.</li>
                <li>Conducting internal audits to ensure adherence to quality standards in academic delivery, infrastructure, and administration.</li>
                <li>Recording and disseminating innovative and effective practices across departments to institutionalize excellence.</li>
                <li>Preparing the institution for NAAC, NBA, or other accreditation bodies by ensuring compliance with their quality criteria.</li>
                <li>Implementing programs to enhance students' technical, professional, and interpersonal skills for better employability and career growth.</li>
                <li>Engaging stakeholders (students, parents, alumni, employers, and industry partners) in the quality assurance process.</li>
                <li>Advocating for eco-friendly campus initiatives and sustainable practices in engineering education.</li>
                <li>Preparing and submitting the AQAR to NAAC or other relevant bodies to showcase progress and quality improvement initiatives.</li>
              </ul>
            </div>

            {/* AQAR Benefits Section */}
            <div className="aqar-section">
              <p className="aqar-intro">
                Preparation and submission of the <strong>Annual Quality Assurance Report (AQAR)</strong> as per the 
                guidelines and parameters of <strong>NAAC</strong> offers several benefits to engineering colleges. By preparing 
                and submitting the AQAR, engineering colleges not only comply with NAAC requirements but 
                also build a foundation for long-term quality enhancement, stakeholder satisfaction, and 
                institutional excellence. These benefits can be categorized as follows:
              </p>

              <ul className="iqacfunbenefits-list">
                <li>Helps in tracking the institution's progress in implementing quality initiatives and addressing areas for improvement.</li>
                <li>Provides a systematic framework for documenting academic and administrative processes, ensuring consistency in quality assurance practices.</li>
                <li>Ensures the institution meets the accreditation requirements, making it ready for assessment and reaccreditation processes.</li>
                <li>Enhances the credibility and reputation of the institution by demonstrating adherence to NAAC quality standards.</li>
                <li>The AQAR promotes transparency in institutional processes, boosting the confidence of stakeholders including students, parents, faculty, and industry partners.</li>
                <li>Demonstrates accountability in utilizing resources and achieving the stated objectives of the institution.</li>
                <li>Helps attract funding and support from government and non-government organizations based on quality performance.</li>
                <li>The AQAR serves as a key input for long-term strategic planning and policy formulation.</li>
                <li>Highlights areas for faculty improvement and training, leading to enhanced teaching effectiveness.</li>
                <li>Improves the quality of education, resulting in better academic outcomes and employability for students.</li>
                <li>Facilitates internal comparisons of performance across departments and activities to maintain high standards.</li>
                <li>Encourages the adoption and documentation of innovative practices that can be replicated across institutions.</li>
                <li>Monitors advancements in research, patents, and collaborations with industries and academic bodies.</li>
                <li>Helps identify areas for fostering innovation and improving research output.</li>
                <li>Drives a culture of continuous quality improvement across academic, administrative, and extracurricular domains.</li>
                <li>Aligns the institution’s goals with sustainable development practices.</li>
              </ul>
            </div>
          </div>
        );


      case 'iqac-policies':
        return (
          <div className="iqacfun-container">
            {/* Header */}
            <div className="iqacfun-header">
              <h1 className="iqacfun-title">Internal Quality Assurance Cell (IQAC)</h1>
            </div>

            {/* IQAC Functions & Benefits Section */}
            <div className="iqacfun-content">
              <h2 className="iqacfunsection-title">Quality policies</h2>
              <p className="iqacfunintro-text">
                The quality policy of IQAC ensures that the institution remains committed to delivering quality education, fostering innovation, and meeting the evolving needs of students and society. The key aspects are:
              </p>
              
              <ul className="iqacfunfunctions-list">
                <li>Establishing a culture of <strong>continuous improvement</strong> in all academic, administrative, and research activities to achieve institutional excellence.</li>
                <li>Promoting the <strong>holistic development</strong> of students through effective teaching-learning practices, extracurricular activities, and skill-building initiatives.</li>
                <li>Ensuring active <strong>participation of stakeholders,</strong> including students, faculty, alumni, employers, and industry partners, in the quality assurance process.</li>
                <li>Fostering a culture of <strong>innovation and research</strong> by encouraging creative thinking, collaboration, and addressing societal challenges through technology.</li>
                <li>Implementing and maintaining <strong>outcome-based education (OBE)</strong> to ensure that graduates meet global competency standards and industry requirements.</li>
                <li>Ensuring <strong>transparency</strong> in decision-making processes and  <strong>accountability</strong>  in implementing quality improvement measures.</li>
                <li>Promoting <strong>environmental sustainability</strong> through eco-friendly practices in academic and administrative operations.</li>
                <li>Ensuring adherence to the quality standards set by <strong>accreditation bodies</strong> like NAAC, NBA, and others to enhance institutional credibility.</li>
                <li>Documenting and institutionalizing <strong>best practices</strong> to maintain high-quality standards across departments and activities.</li>
                <li>Enhancing <strong>faculty competencies</strong> and upgrading <strong>infrastructure and resourcess</strong> to support effective teaching, learning, and research.</li>
              </ul>
            </div>

            {/* AQAR Benefits Section */}
            <div className="aqar-section">
              <p className="aqar-intro">
                 <strong>The main thrust areas improving through the above is</strong>
              </p>

              <ul className="iqacfunbenefits-list">
                <li>Internal and External Audits</li>
                <li>Academics</li>
                <li>External Evaluation</li>
                <li>Documentation</li>
                <li>Administration</li>
                <li>Research</li>
                <li>Co and Extracurricular Activities</li>
              </ul>
            </div>
          </div>
        );

      
      case "iqac-members":
          return (
              <div className="adcontent-section">
                {/* Header */}
                <div className="adsection-header">
                  
                    
                    <h2>IQAC Members</h2>
                  
                </div>

                {/* Description */}
                <div className="committee-description">
                  <p>
                    The Composition of IQAC and its members is as follows:
                  </p>
                </div>

                {/* Committee Table */}
                <div className="table-container">
                  <table className="committee-table">
                    <tbody>
                      {iqac_members.map((item, index) => (
                        <tr key={index} className={`table-row ${index % 2 === 0 ? 'row-even' : 'row-odd'}`}>
                          {/* Role Column */}
                          <td className="role-column">
                            <div className="role-content">
                              <span className={`role-icon ${item.roleType}`}>
                                {item.roleType === 'convener' && <FaUser />}
                                {item.roleType === 'co-convener' && <FaUsers />}
                                {item.roleType === 'member' && <FaUsers />}
                                {item.roleType === 'parent' && <FaUser />}
                              </span>
                              <span className="role-text">{item.role}</span>
                            </div>
                          </td>
                          
                          {/* Members Column */}
                          <td className="members-column">
                            <div className="members-list">
                              {item.members.map((member, memberIndex) => (
                                <div key={memberIndex} className="member-item">
                                  <div className={`member-dot ${item.roleType}`}></div>
                                  <span className="member-name">{member}</span>
                                </div>
                              ))}
                            </div>
                          </td>

                          
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );


      case "iqac-aqar":
        return (
          <div className="repiqac-container">
            {/* Header Section */}
            <div className="repiqac-header">
              <div className="iqac-header-overlay"></div>
              <div className="repiqac-header-content">
                <div className="repiqac-header-title">
                  <FileText className="iqac-header-icon" />
                  <h1 className="repiqac-header-text">
                    Internal Quality Assurance Cell
                  </h1>
                </div>
                <p className="repiqac-header-subtitle">
                  (IQAC)
                </p>
              </div>
            </div>

            {/* Content Section */}
            <div className="repiqac-content">
              {/* Title */}
              <div className="iqac-title-section">
                <h2 className="repiqac-main-title">
                  AQAR Reports
                </h2>
                <div className="iqac-title-divider"></div>
                <p className="iqac-title-description">
                  Annual Quality Assurance Reports - Yearly Status Documentation
                </p>
              </div>

              {/* Reports List */}
              <div className="iqac-reports-list">
                {reports.map((report, index) => (
                  <div
                    key={report.year}
                    className={`iqac-report-card ${report.type}`}
                    onClick={() => handleReportClick(report.year)}
                  >
                    <div className="iqac-report-content">
                      <div className="iqac-report-main">
                        {/* Left Section */}
                        <div className="iqac-report-left">
                          <div className="iqac-report-icon-wrapper">
                            <Calendar className="iqac-report-icon" />
                          </div>
                          <div className="iqac-report-info">
                            <h3>Yearly Status Report</h3>
                            <div className="iqac-report-year-section">
                              <span className="iqac-report-year">
                                {report.year}
                              </span>
                              <span className={`iqac-status-badge ${report.type}`}>
                                {report.status}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Right Section */}
                        <div className="iqac-report-actions">
                          
                          <button className="iqac-view-btn">
                            View Report
                          </button>
                        </div>
                      </div>

                      
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );


      default:
        return (
          <div className="adcontent-section">
            <div className="adsection-header">
              <h2 style={{ textTransform: 'capitalize' }}>{activeTab.replace('-', ' ')}</h2>
            </div>
            <div className="placeholder-content">
              <BookOpen size={64} className="placeholder-icon" />
              <h3>Content Coming Soon</h3>
              <p>This section is currently being developed. Please check back soon for updates.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="admin-page">
      {/* Hero Banner */}
      <div className="hero-banner">
        <div className="hero-overlay"></div>
        <div className="adhero-content">
          <h1 className="hero-title">ADMINISTRATION</h1>
          <p className="hero-subtitle">Excellence in Technical Education & Leadership</p>
          <div className="breadcrumb">
            <span>Home</span>
            <ChevronRight size={16} />
            <span>Administration</span>
          </div>
        </div>
      </div>

      <div className="admain-container">
        <div className="content-wrapper">
          {/* Main Content */}
          <div className="admain-content">
            {renderContent()}
          </div>

          {/* Right Sidebar */}
          <div className="rightmenu">
            <div className="rightmenu-header">
              <h3>Administration</h3>
            </div>
            <nav className="rightmenu-nav">
              {rightmenuItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div key={item.id} className="nav-item">
                    {item.hasDropdown ? (
                      <>
                        <button
                          onClick={() => toggleMenu(item.id)}
                          className={`nav-button dropdown-toggle ${expandedMenus[item.id] ? 'expanded' : ''}`}
                        >
                          <div className="nav-button-content">
                            <IconComponent size={18} />
                            <span>{item.label}</span>
                          </div>
                          {expandedMenus[item.id] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                        {expandedMenus[item.id] && (
                          <div className="dropdown-menu">
                            {item.subItems.map((subItem) => (
                              <button
                                key={subItem.id}
                                onClick={() => setActiveTab(subItem.id)}
                                className={`nav-button sub-item ${activeTab === subItem.id ? 'active' : ''}`}
                              >
                                <span>{subItem.label}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <button
                        onClick={() => setActiveTab(item.id)}
                        className={`nav-button ${activeTab === item.id ? 'active' : ''}`}
                      >
                        <div className="nav-button-content">
                          <IconComponent size={18} />
                          <span>{item.label}</span>
                        </div>
                      </button>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      
    </div>
  );  
};

export default CollegeAdministrationPage;