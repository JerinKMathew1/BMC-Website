import React, { useState, useEffect } from 'react';
import { Clock, Users, Award, BookOpen, TrendingUp, Globe, Briefcase, Settings, Building, Zap, Car, Wrench } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import './Academics.css';

const Academics = () => {
  const [activeTab, setActiveTab] = useState('btech');
  const location = useLocation();

  // Check for tab parameter in URL and set active tab accordingly
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tab = urlParams.get('tab');
    if (tab && ['btech', 'mba', 'polytechnic'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [location]);

  const programsData = {
    btech: {
      title: "Bachelor of Technology (B.Tech)",
      duration: "4 Years",
      seats: "120 Seats",
      eligibility: "10+2 with Physics, Chemistry, Mathematics",
      approval: "AICTE Approved",
      branches: [
        {
          name: "Computer Science and Engineering",
          icon: <BookOpen size={20} />,
          description: "Cutting-edge curriculum covering AI, ML, Data Science, and Software Development",
          highlights: ["Python Programming", "Machine Learning", "Web Development", "Database Management"],
          career: "Software Engineer, Data Scientist, AI Specialist"
        },
        {
          name: "Artificial Intelligence",
          icon: <TrendingUp size={20} />,
          description: "Specialized program focusing on AI technologies and intelligent systems",
          highlights: ["Deep Learning", "Neural Networks", "Computer Vision", "Natural Language Processing"],
          career: "AI Engineer, Research Scientist, ML Engineer"
        },
        {
          name: "Electronics and Communication Engineering",
          icon: <Zap size={20} />,
          description: "Comprehensive study of electronic systems and communication technologies",
          highlights: ["Digital Electronics", "Signal Processing", "VLSI Design", "Wireless Communication"],
          career: "Electronics Engineer, Telecom Engineer, Circuit Designer"
        },
        {
          name: "Mechanical Engineering",
          icon: <Settings size={20} />,
          description: "Traditional engineering discipline with modern manufacturing techniques",
          highlights: ["CAD/CAM", "Thermodynamics", "Manufacturing Processes", "Robotics"],
          career: "Mechanical Engineer, Design Engineer, Production Manager"
        },
        {
          name: "Civil Engineering",
          icon: <Building size={20} />,
          description: "Infrastructure development and construction management expertise",
          highlights: ["Structural Design", "Construction Management", "Environmental Engineering", "Smart Cities"],
          career: "Civil Engineer, Project Manager, Structural Consultant"
        },
        {
          name: "Electrical Engineering",
          icon: <Zap size={20} />,
          description: "Power systems, control systems, and electrical machinery specialization",
          highlights: ["Power Systems", "Control Engineering", "Renewable Energy", "Smart Grid Technology"],
          career: "Electrical Engineer, Power Systems Engineer, Control Systems Specialist"
        }
      ]
    },
    mba: {
      title: "Master of Business Administration (MBA)",
      duration: "2 Years",
      seats: "60 Seats",
      eligibility: "Bachelor's Degree with minimum 50% marks",
      approval: "Top Ranked Program",
      branches: [
        {
          name: "Finance",
          icon: <TrendingUp size={20} />,
          description: "Comprehensive financial management and investment analysis program",
          highlights: ["Corporate Finance", "Investment Banking", "Risk Management", "Financial Analytics"],
          career: "Financial Analyst, Investment Banker, Portfolio Manager"
        },
        {
          name: "Marketing",
          icon: <Globe size={20} />,
          description: "Strategic marketing and brand management with digital focus",
          highlights: ["Digital Marketing", "Brand Strategy", "Consumer Behavior", "Market Research"],
          career: "Marketing Manager, Brand Manager, Digital Marketing Specialist"
        },
        {
          name: "Human Resources",
          icon: <Users size={20} />,
          description: "People management and organizational development expertise",
          highlights: ["Talent Management", "Organizational Behavior", "HR Analytics", "Employee Relations"],
          career: "HR Manager, Talent Acquisition Specialist, Organizational Development Consultant"
        }
      ]
    },
    polytechnic: {
      title: "Polytechnic Diploma",
      duration: "3 Years",
      seats: "180 Seats",
      eligibility: "10th Standard with minimum 50% marks",
      approval: "100% Placement Record",
      branches: [
        {
          name: "Electrical Engineering",
          icon: <Zap size={20} />,
          description: "Practical training in electrical systems and power distribution",
          highlights: ["Electrical Circuits", "Power Distribution", "Motor Control", "Industrial Automation"],
          career: "Electrical Technician, Maintenance Engineer, Power Plant Operator"
        },
        {
          name: "Automobile Engineering",
          icon: <Car size={20} />,
          description: "Hands-on training in automotive technology and maintenance",
          highlights: ["Engine Technology", "Automotive Electronics", "Vehicle Maintenance", "Hybrid Technology"],
          career: "Automotive Technician, Service Advisor, Quality Control Inspector"
        },
        {
          name: "Tool & Die Engineering",
          icon: <Wrench size={20} />,
          description: "Specialized training in manufacturing tools and precision engineering",
          highlights: ["Precision Machining", "Die Design", "CNC Programming", "Quality Control"],
          career: "Tool Designer, Die Maker, CNC Operator"
        }
      ]
    }
  };

  const currentProgram = programsData[activeTab];

  return (
    <div className="academic-academics-container">
      <div className="academic-main-content">
        {/* Program Tabs */}
        <div className="academic-tab-container">
          {Object.keys(programsData).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`academic-tab-button ${activeTab === key ? 'academic-tab-active' : ''}`}
            >
              {programsData[key].title.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Program Overview */}
        <div className="academic-program-overview">
          <h2 className="academic-program-title">
            {currentProgram.title}
          </h2>
          
          <div className="academic-program-info-grid">
            <div className="academic-info-card">
              <Clock size={24} className="academic-info-icon" />
              <div>
                <div className="academic-info-label">Duration</div>
                <div className="academic-info-value">{currentProgram.duration}</div>
              </div>
            </div>
            
            <div className="academic-info-card">
              <Users size={24} className="academic-info-icon" />
              <div>
                <div className="academic-info-label">Intake</div>
                <div className="academic-info-value">{currentProgram.seats}</div>
              </div>
            </div>
            
            <div className="academic-info-card">
              <Award size={24} className="academic-info-icon" />
              <div>
                <div className="academic-info-label">Status</div>
                <div className="academic-info-value">{currentProgram.approval}</div>
              </div>
            </div>
            
            <div className="academic-info-card">
              <BookOpen size={24} className="academic-info-icon" />
              <div>
                <div className="academic-info-label">Eligibility</div>
                <div className="academic-info-value academic-eligibility-text">{currentProgram.eligibility}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Branches/Specializations */}
        <div className="academic-branches-grid">
          {currentProgram.branches.map((branch, index) => (
            <div key={index} className="academic-branch-card">
              <div className="academic-branch-header">
                <div className="academic-branch-icon">
                  {branch.icon}
                </div>
                <h3 className="academic-branch-name">
                  {branch.name}
                </h3>
              </div>
              
              <p className="academic-branch-description">
                {branch.description}
              </p>
              
              <div className="academic-highlights-section">
                <h4 className="academic-highlights-title">
                  Key Highlights:
                </h4>
                <div className="academic-highlights-container">
                  {branch.highlights.map((highlight, idx) => (
                    <span key={idx} className="academic-highlight-chip">
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="academic-career-section">
                <div className="academic-career-header">
                  <Briefcase size={16} className="academic-career-icon" />
                  <span className="academic-career-title">
                    Career Opportunities:
                  </span>
                </div>
                <p className="academic-career-text">
                  {branch.career}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Academics;