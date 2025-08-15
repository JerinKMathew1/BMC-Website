import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp, Users, FileText, BookOpen, Presentation, FolderOpen } from 'lucide-react';
import './StudentAssessment.css';

const StudentAssessment = () => {
  const [expandedSections, setExpandedSections] = useState({});
  const navigate = useNavigate();

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleSidebarClick = (title) => {
    if (title === 'Exam Related Grievances') {
      navigate('/academics/exam-grievances');
    }
  };

  const assessmentSections = [
    {
      id: 'theory',
      title: 'Theory courses',
      icon: <BookOpen size={20} />,
      content: [
        'Regular assignments and quizzes to assess understanding',
        'Mid-term examinations covering core concepts',
        'Final examinations with comprehensive coverage',
        'Continuous evaluation through class participation',
        'Online assessment tools for real-time feedback'
      ]
    },
    {
      id: 'laboratory',
      title: 'Laboratory courses',
      icon: <FileText size={20} />,
      content: [
        'Hands-on practical experiments and exercises',
        'Lab report submissions with detailed analysis',
        'Viva voce examinations for practical knowledge',
        'Group experiments and collaborative assessments',
        'Equipment handling and safety protocol evaluations'
      ]
    },
    {
      id: 'comprehensive',
      title: 'Comprehensive examination',
      icon: <FileText size={20} />,
      content: [
        'End-semester comprehensive examinations',
        'Integration of multiple subject areas',
        'Problem-solving and analytical thinking assessment',
        'Time-bound written examinations',
        'Standardized evaluation criteria across all departments'
      ]
    },
    {
      id: 'seminar',
      title: 'Seminar',
      icon: <Presentation size={20} />,
      content: [
        'Student presentations on specialized topics',
        'Research methodology and literature review',
        'Peer evaluation and feedback sessions',
        'Faculty assessment of presentation skills',
        'Q&A sessions to test depth of understanding'
      ]
    },
    {
      id: 'project',
      title: 'Project',
      icon: <FolderOpen size={20} />,
      content: [
        'Individual and team-based project work',
        'Industry-relevant problem-solving projects',
        'Regular progress monitoring and guidance',
        'Final project defense and demonstration',
        'Innovation and creativity assessment criteria'
      ]
    }
  ];

  const sidebarItems = [
    { title: 'Internal Assessment', active: true },
    { title: 'Exam Related Grievances', active: false },
    { title: 'Attainment Of CO And PO', active: false }
  ];

  return (
    <div className="stud-assessment-container">
      <div className="stud-main-content">
        <div className="stud-content-wrapper">
          <div className="stud-sidebar">
            <h3>Assessment</h3>
            <ul className="stud-sidebar-menu">
              {sidebarItems.map((item, index) => (
                <li 
                  key={index} 
                  className={item.active ? 'stud-active' : ''}
                  onClick={() => handleSidebarClick(item.title)}
                  style={{ cursor: 'pointer' }}
                >
                  <Users size={16} />
                  {item.title}
                </li>
              ))}
            </ul>
          </div>

          <div className="stud-assessment-content">
            <div className="stud-content-header">
              <h2>Internal Assessment</h2>
              <p>Procedures for Internal assessment of different courses are enumerated in the following section.</p>
            </div>

            <div className="stud-assessment-sections">
              {assessmentSections.map((section) => (
                <div key={section.id} className="stud-assessment-card">
                  <div 
                    className="stud-card-header"
                    onClick={() => toggleSection(section.id)}
                  >
                    <div className="stud-header-left">
                      {section.icon}
                      <span>{section.title}</span>
                    </div>
                    <div className="stud-expand-icon">
                      {expandedSections[section.id] ? 
                        <ChevronUp size={20} /> : 
                        <ChevronDown size={20} />
                      }
                    </div>
                  </div>
                  
                  <div className={`stud-card-content ${expandedSections[section.id] ? 'stud-expanded' : ''}`}>
                    <ul>
                      {section.content.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentAssessment;