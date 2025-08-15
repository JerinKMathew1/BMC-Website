import React from "react";
import "./fundedproject.css";

const FundedProjectsTable = () => {
  const projects = [
    {
      slNo: 1,
      name: "International Conference on Circuit, Power and Computing Technologies(ICCPCT 228)",
      investigator: "Dr. L Padma Suresh",
      year: "17-04-2017",
      amount: "40,000/-",
      duration: "2 Days",
      agency: "Indian Space Research Organization",
    },
    {
      slNo: 2,
      name: "National Workshop on Smart Grid and Solar Power",
      investigator: "Dr. L Padma Suresh",
      year: "03-11-2017",
      amount: "34,550/-",
      duration: "2 Days",
      agency: "Kerala State Council for Science, Technology and Environment",
    },
    {
      slNo: 3,
      name: "FDP on Skill set Requirement and Research Opportunities in Industrial Revolution",
      investigator: "Dr. L Padma Suresh",
      year: "26-04-2021",
      amount: "50,000/-",
      duration: "2 Days",
      agency: "APJ Abdul Kalam Technological University",
    },
    {
      slNo: 4,
      name: "Scheme for Promoting Interests, Creativity and Ethics among Students (SPICES)",
      investigator: "P V Manoj Kumar",
      year: "05-07-2021",
      amount: "1,00,000/-",
      duration: "6 Months",
      agency: "All India Council for Technical Education",
    },
    {
      slNo: 5,
      name: "International Conference on Material Science & Computational Engineering (ICMCE 15%2)",
      investigator: "Dr. L Padma Suresh",
      year: "10-03-2022",
      amount: "1,55,300/-",
      duration: "2 Days",
      agency: "All India Council for Technical Education",
    },
    {
      slNo: 6,
      name: "International Conference on Circuit, Power and Computing Technologies(ICCPCT 15%3)",
      investigator: "Dr. L Padma Suresh",
      year: "10-05-2023",
      amount: "2,00,000/-",
      duration: "2 Days",
      agency: "Science & Engineering Research Board",
    },
    {
      slNo: 7,
      name: "Seminar on Soft Computing Applications in Water Resources Engineering",
      investigator: "Dr. L Padma Suresh",
      year: "26-07-2023",
      amount: "1,50,000/-",
      duration: "2 Days",
      agency: "Department of Water Resources, RD&GR, MoJS, New Delhi",
    },
    {
      slNo: 8,
      name: "Seminar on Advancing Agriculture through Integrated Water Resource Management and Precision Farming Technologies",
      investigator: "Dr. L Padma Suresh",
      year: "04-03-2024",
      amount: "1,50,000/-",
      duration: "2 Days",
      agency: "Department of Water Resources, RD&GR, MoJS, New Delhi",
    },
    {
      slNo: 9,
      name: "Seminar On Quantum Machine Computing Approach to Identify Natural Calamities and Environmental Issues",
      investigator: "Dr. L Padma Suresh",
      year: "26-04-2024",
      amount: "1,50,000/-",
      duration: "2 Days",
      agency: "Anusandhan National Research Foundation (SERB)",
    },
    {
      slNo: 10,
      name: "Seminar On Deep Planning Techniques and Tools for Medical applications",
      investigator: "Dr. S H Krishnaveni",
      year: "26-04-2024",
      amount: "1,50,000/-",
      duration: "2 Days",
      agency: "Anusandhan National Research Foundation (SERB)",
    },
  ];

  return (
    <div className="fund-table-container">
      <h2>Funded Project/Grant</h2>
      <table className="fund-table">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Name of Project/Program</th>
            <th>Principal Investigator</th>
            <th>Year of Sanctioned</th>
            <th>Amount Sanctioned</th>
            <th>Duration of Project</th>
            <th>Name of Funding Agency</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.slNo}>
              <td>{project.slNo}</td>
              <td>{project.name}</td>
              <td>{project.investigator}</td>
              <td>{project.year}</td>
              <td>{project.amount}</td>
              <td>{project.duration}</td>
              <td>{project.agency}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FundedProjectsTable;