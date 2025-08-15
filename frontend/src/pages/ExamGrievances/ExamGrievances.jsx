import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  ChevronUp,
  Users,
  FileText,
  AlertCircle,
  Building,
  University
} from 'lucide-react';
import './ExamGrievances.css';

const ExamGrievances = () => {
  const [expandedSections, setExpandedSections] = useState({});
  const navigate = useNavigate();

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleSidebarClick = (title) => {
    if (title === 'Internal Assessment') {
      navigate('/academics/student-assessment');
    }
  };

  const grievanceSections = [
    {
      id: 'transparency',
      title: 'Transparency in Internal Assessment',
      icon: <FileText size={20} />,
      content: [
        'Faculty members inform students about various assessment components at the beginning of the semester',
        'Internal assessment test schedules are prepared as per university guidelines and communicated well in advance',
        'Two invigilators are assigned to each hall to ensure proper conduct of formative tests',
        'Evaluation is completed by course handling faculty within three days from examination date',
        'Random verification of corrected answer scripts by HOD to ensure standard evaluation process',
        'Corrected answer papers are distributed to students for verification and immediate grievance redressal',
        'Marks obtained in internal assessment tests are displayed on department notice board',
        'Students must submit lab records regularly noting values in observation and validating theoretical aspects',
        'Day-to-day performance assessment for every experiment including regularity, performance, viva and record submission',
        'For lab courses, marks/grades for each experiment are indicated in observation/record with viva voce testing'
      ]
    },
    {
      id: 'project_evaluation',
      title: 'Project Evaluation Process',
      icon: <Users size={20} />,
      content: [
        'Project evaluation is conducted by Project Review Committee along with project guides',
        'Quality assessment focuses on independent learning and practical approach to real-time applications',
        'End examination for laboratory and projects conducted with internal and external examiners',
        'External examiners are appointed from other colleges as decided by the University'
      ]
    },
    {
      id: 'departmental',
      title: 'Departmental Level Grievance Redressal',
      icon: <Building size={20} />,
      content: [
        'Continuous evaluation carried out by faculty for theory lectures, labs, assignments, and unit tests',
        'Midterm marks are allotted based on defined strategies and displayed on notice board',
        'Any queries are discussed directly with faculty and Head of Department (HOD)',
        'Faculty provides immediate clarification on assessment criteria and marking schemes',
        'Students can approach HOD for resolution of assessment-related concerns'
      ]
    },
    {
      id: 'college',
      title: 'College Level Grievance Redressal',
      icon: <AlertCircle size={20} />,
      content: [
        'Institute appoints Senior Supervisor for smooth conduct of KTU examinations',
        'Chief Examination Officer resolves problems faced by students during examinations',
        'Grievances during online/theory examinations are discussed with Principal',
        'Issues are forwarded to university through examination section when necessary',
        'Institution ensures fair and transparent examination conduct at all levels'
      ]
    },
    {
      id: 'university',
      title: 'University Level Grievance Redressal',
      icon: <University size={20} />,
      content: [
        'Queries related to results and mark sheet corrections handled at KTU examination section',
        'Issues with university-issued certificates are processed through college examination section',
        'Students can apply for revaluation by paying necessary processing fee',
        'Recounting and challenged evaluation options available for dissatisfied students',
        'All university-level grievances are forwarded through proper college channels'
      ]
    }
  ];

  const sidebarItems = [
    { title: 'Internal Assessment', active: false },
    { title: 'Exam Related Grievances', active: true },
    { title: 'Attainment Of CO And PO', active: false }
  ];

  return (
    <div className="exam-container">
      <div className="exam-main-content">
        <div className="exam-content-wrapper">
          {/* Sidebar */}
          <div className="exam-sidebar">
            <h3>Assessment</h3>
            <ul className="exam-sidebar-menu">
              {sidebarItems.map((item, index) => (
                <li
                  key={index}
                  className={item.active ? 'exam-active' : ''}
                  onClick={() => handleSidebarClick(item.title)}
                  style={{ cursor: 'pointer' }}
                >
                  <Users size={16} />
                  {item.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Content */}
          <div className="exam-content">
            <div className="exam-content-header">
              <h2>Exam Related Grievances</h2>
              <p className="exam-subtitle">
                Mechanism to deal with examination related grievances is transparent, time-bound and efficient.
              </p>
              <p className="exam-description">
                There is complete transparency in the internal assessment. The criterion adopted is as directed by the university.
              </p>
            </div>

            <div className="exam-sections">
              {grievanceSections.map((section) => (
                <div key={section.id} className="exam-card">
                  <div
                    className="exam-card-header"
                    onClick={() => toggleSection(section.id)}
                  >
                    <div className="exam-header-left">
                      {section.icon}
                      <span>{section.title}</span>
                    </div>
                    <div className="exam-expand-icon">
                      {expandedSections[section.id] ? (
                        <ChevronUp size={20} />
                      ) : (
                        <ChevronDown size={20} />
                      )}
                    </div>
                  </div>

                  <div
                    className={`exam-card-content ${
                      expandedSections[section.id] ? 'exam-expanded' : ''
                    }`}
                  >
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

export default ExamGrievances;