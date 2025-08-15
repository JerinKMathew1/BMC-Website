// Supervisors.js
import React from 'react';
import './supervisors.css';

const supervisors = [
    {
        name: "DR. L. PADMASURESH",
        title: "PRINCIPAL",
        description: `Dr. L. Padma Suresh received his B.E. Electrical and Electronics Engineering from Noorul Islam College of Engineering in 1999, M.E. Process Control and Instrumentation in 2000 from Annamalai University, and Ph.D. Electrical Engineering in 2010 from Dr. M.G.R University and Ph.D. Computer Science Engineering from M.S. University. Presently he is working as Principal of Baselios Mathews II College of Engineering, Kollam, Kerala. He has 18 years of diverse experience in teaching. He is a Life Member of ISTE and a Senior IEEE Member. His research interests include Artificial Intelligence, Control Systems, Power Electronics, and Image Processing.`,
    },
    {
        name: "Dr. Mathew Varghese Vaidyan",
        title: "Professor, HoD EEE Department",
        description: `Prof. (Dr.) Mathew Varghese Vaidyan joined the institute in Dec. 2018 as Professor & Head and also Dean (Research) in the Department of Electrical & Electronics Engineering, after nearly 40 years at NIT Calicut in various faculty roles including Professor and Senator. He has published numerous articles in reputed international journals and conferences, with five being SC-indexed. He has guided three PhD scholars, two independently and one jointly. Recently, he was approved as a research supervisor of APJ Abdul Kalam Technological University, Thiruvananthapuram.`,
    },
    {
        name: "Dr. S.H. Krishna Veni",
        title: "Associate Professor",
        description: `Dr. S.H. Krishna Veni received her B.E. in Computer Science and Engineering from Noorul Islam College of Engineering in 2003, M.E. in Computer Science and Engineering in 2005 from Anna University, and Ph.D. in Computer Science in 2013 from Manonmaniam Sundarnar University, Tirunelveli, Tamil Nadu. She is currently an Associate Professor in the Department of CSE, Baselios Mathews II College of Engineering, Kollam, Kerala. With 17 years of teaching experience, she is a Life Member of ISTE. Her research interests include Artificial Intelligence, Image Processing, Networks, and Data Mining.`,
    }
];

const Supervisors = () => {
    return (
        <div className="supervisors-container">
            <h2>Approved Research Supervisors</h2>
            <div className="cards">
                {supervisors.map((sup, index) => (
                    <div key={index} className="card">
                        <h3>{sup.name}</h3>
                        <h4>{sup.title}</h4>
                        <p>{sup.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Supervisors;