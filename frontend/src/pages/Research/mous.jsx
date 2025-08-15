import React from 'react';
import './patent.css';

const patentData = [

      {
        id: 1,
        signedWith: "Kerala Electrical and Allied Engineering co.Ltd.",
        department: "Mechanical",
        collaboration: "Internship, Training",
        link: "#"
    },
    {
        id: 2,
        signedWith: "CADD Centre, Kollam",
        department: "Mechanical",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 3,
        signedWith: "Autodesk",
        department: "Electronics",
        collaboration: "Internship, Training",
        link: "#"
    },
    {
        id: 4,
        signedWith: "SMEC automation private Ltd.",
        department: "Electronics",
        collaboration: "Internship",
        link: "#"
    },
    {
        id: 5,
        signedWith: "BOTS embedded solutions",
        department: "Electronics",
        collaboration: "Internship",
        link: "#"
    },
    {
        id: 6,
        signedWith: "ICRAF technologies",
        department: "Electronics",
        collaboration: "Project",
        link: "#"
    },
    {
        id: 7,
        signedWith: "Kerala Electrical and Allied Engineering co.Ltd.",
        department: "Electronics",
        collaboration: "Project",
        link: "#"
    },
    {
        id: 8,
        signedWith: "Walco solutions",
        department: "Applied electronics",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 9,
        signedWith: "ICRAF innovations private Ltd.",
        department: "Applied electronics",
        collaboration: "Internship, Training",
        link: "#"
    },
    {
        id: 10,
        signedWith: "Vi microsystems private limited",
        department: "EEE",
        collaboration: "Internship, Training",
        link: "#"
    },
    {
        id: 11,
        signedWith: "CADCENTER, Chennai",
        department: "EEE",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 12,
        signedWith: "J-craft technologies",
        department: "EEE",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 13,
        signedWith: "Arcite, Kollam",
        department: "EEE",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 14,
        signedWith: "Kerala Electrical and Applied Engineering co.Ltd.",
        department: "EEE",
        collaboration: "Internship, Training",
        link: "#"
    },
    {
        id: 15,
        signedWith: "Habitat technology group",
        department: "Civil",
        collaboration: "Internship, Training",
        link: "#"
    },
    {
        id: 16,
        signedWith: "De'land designers",
        department: "Civil",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 17,
        signedWith: "Awas builders and developers",
        department: "Civil",
        collaboration: "Internship, Training",
        link: "#"
    },
    {
        id: 18,
        signedWith: "Venture technologies private Ltd",
        department: "Computer science",
        collaboration: "Internship",
        link: "#"
    },
    {
        id: 19,
        signedWith: "Network systems",
        department: "Computer science",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 20,
        signedWith: "Study spring",
        department: "Computer science",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 21,
        signedWith: "Venture technologies private Ltd",
        department: "Computer science",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 22,
        signedWith: "Stegoc technologies",
        department: "Computer science",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 23,
        signedWith: "Christian College of Engineering and Technology, Bhilai",
        department: "MBA",
        collaboration: "Research Collaboration, Student & Faculty Exchange",
        link: "#"
    },
    {
        id: 24,
        signedWith: "Indira Institute of Business management, Mumbai",
        department: "MBA",
        collaboration: "Research Collaboration, Student & Faculty Exchange",
        link: "#"
    },
    {
        id: 25,
        signedWith: "Indian Institute of Infrastructure & Construction (IIIC), Kollam",
        department: "BMCE",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 26,
        signedWith: "ICTAK, Thiruvananthapuram",
        department: "BMCE",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 27,
        signedWith: "Inmakes Infotech Pvt. Ltd",
        department: "BMCE",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 28,
        signedWith: "iNCAETEK Solutions Pvt. Ltd, Trivandrum",
        department: "BMCE",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 29,
        signedWith: "ISDC Projects India Pvt. Ltd, Bengaluru.",
        department: "BMCE",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 30,
        signedWith: "INTI International University, Malaysia",
        department: "BMCE",
        collaboration: "Academic Program Collaboration",
        link: "#"
    },
    {
        id: 31,
        signedWith: "ISDC Projects India Pvt. Ltd, Bengaluru.",
        department: "MBA",
        collaboration: "Project, Training",
        link: "#"
    },
    {
        id: 32,
        signedWith: "KAAF University College, Ghana",
        department: "BMCE",
        collaboration: "Academic Program Collaboration",
        link: "#"
    },
    {
        id: 33,
        signedWith: "St. Thomas College, Bhilai",
        department: "MBA",
        collaboration: "Research Collaboration, Student & Faculty Exchange",
        link: "#"
    },
    {
        id: 34,
        signedWith: "United Electrical Industries Ltd. Kollam",
        department: "EEE",
        collaboration: "Project, Training",
        link: "#"
    }


];

export default function PatentTable() {
    return (
        <div className="table-container">
         
            <table className="patent-table">
                <thead>
                    <tr>
                        <th>Sl.No</th>
                        <th>MoU signed with</th>
                        <th>Department</th>
                        <th>Nature of Collaburation</th>
                        <th>Document</th>
                       
                    </tr>
                </thead>
                <tbody>
                    {patentData.map((row) => (
                        <tr key={row.id}>
                            <td>{row.id}</td>
                            <td>{row.signedWith}</td>
                            <td>{row.department}</td>
                            <td>{row.collaboration}</td>
                            <td><p>N/A</p></td>
                            
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
