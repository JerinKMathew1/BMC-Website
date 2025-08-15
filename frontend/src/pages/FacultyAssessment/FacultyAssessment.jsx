import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users } from 'lucide-react';
import './FacultyAssessment.css'; // CSS file should reflect new class names
import facultyAssessmentImg from '../../assets/FacultyAssess.png';

const FacultyAssessment = () => {
  const navigate = useNavigate();

  const handleSidebarClick = (title) => {
    if (title === 'Exam Related Grievances') {
      navigate('/academics/exam-grievances');
    }
    // Add more navigation logic for other items if needed
  };

  const sidebarItems = [
    { title: 'Internal Assessment', active: false },
    { title: 'Exam Related Grievances', active: false },
    { title: 'Attainment Of CO And PO', active: false }
  ];

  return (
    <div className="fac-assessment-container">
      {/* Main content */}
      <div className="fac-main-content">
        <div className="fac-content-wrapper">
          {/* Left sidebar */}
          <div className="fac-sidebar">
            <h3>Assessment</h3>
            <ul className="fac-sidebar-menu">
              {sidebarItems.map((item, index) => (
                <li 
                  key={index} 
                  className={item.title === 'Faculty Assessment' ? 'fac-active' : ''}
                  onClick={() => handleSidebarClick(item.title)}
                  style={{ cursor: 'pointer' }}
                >
                  <Users size={16} />
                  {item.title}
                </li>
              ))}
              {/* Add Faculty Assessment as active item */}
              <li className="fac-active">
                <Users size={16} />
                Faculty Assessment
              </li>
            </ul>
          </div>

          {/* Main faculty assessment content */}
          <div className="fac-assessment-content">
            <div className="fac-content-header">
              <h2>Faculty Assessment</h2>
              <p>Faculty assessment procedures and evaluation criteria are outlined below.</p>
            </div>

            {/* Faculty Assessment Image */}
            <div className="fac-assessment-image">
              <img 
                src={facultyAssessmentImg}
                alt="Faculty Assessment Process" 
                style={{
                  width: '100%',
                  maxWidth: '750px',
                  height: 'auto',
                  borderRadius: '12px',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
                  margin: '0 auto',
                  display: 'block'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyAssessment;