import React from 'react';
import './scholars.css';

const ResearchScholarsTable = () => {
    const scholars = [
        {
            slNo: 1,
            name: 'Abhilash Parthan',
            supervisor: 'Dr. L. Padma Suresh',
            title: 'Improved control strategies for Induction motor drives',
            university: 'APJ Abdul Kalam Technological University',
            status: 'Comprehensive viva completed'
        },
        {
            slNo: 2,
            name: 'S Divya',
            supervisor: 'Dr. L. Padma Suresh',
            title: 'Deep learning approach for Medical Image Enhancement',
            university: 'APJ Abdul Kalam Technological University',
            status: 'Comprehensive viva completed'
        },
        {
            slNo: 3,
            name: 'Ambika Sekhar',
            supervisor: 'Dr. L. Padma Suresh',
            title: 'A novel automatic classification algorithm for pulmonary veins & arteries separation in CT images',
            university: 'APJ Abdul Kalam Technological University',
            status: 'Comprehensive viva completed'
        },
        {
            slNo: 4,
            name: 'Teena',
            supervisor: 'Dr. L. Padma Suresh',
            title: 'Harmonic Elimination in Multilevel Inverters using Bioinspired Algorithms',
            university: 'Noorul Islam Centre For Higher Education',
            status: 'Course work completed'
        },
        {
            slNo: 5,
            name: 'Anjali Krishan',
            supervisor: 'Dr. L. Padma Suresh',
            title: 'Crucial Analysis of Novel half controlled Random Frequency Inverted Sine Carrier PWM for Three Phase Voltage Source Inverter',
            university: 'Noorul Islam Centre For Higher Education',
            status: 'Course work completed'
        },
        {
            slNo: 6,
            name: 'Anil J',
            supervisor: 'Dr. L. Padma Suresh',
            title: 'A novel approach to expression independent face recognition problem',
            university: 'Noorul Islam Centre For Higher Education',
            status: 'Synopsis submitted'
        },
        {
            slNo: 7,
            name: 'Ferlin Deva Shahila',
            supervisor: 'Dr. S.H. Krishna Veni',
            title: 'Empirical Study and Development of Image Enhancement Techniques',
            university: 'Noorul Islam Centre For Higher Education',
            status: 'Thesis submitted'
        },
        {
            slNo: 8,
            name: 'Anugraha',
            supervisor: 'Dr. S.H. Krishna Veni',
            title: 'Trusted secure routing for mobile adhoc networks using hybrid trust model',
            university: 'Noorul Islam Centre For Higher Education',
            status: 'Comprehensive viva completed'
        },
        {
            slNo: 9,
            name: 'Deepa Rajan S',
            supervisor: 'Dr. Karthika',
            title: 'Cyber Security',
            university: 'Vels University, Chennai',
            status: 'Registration completed'
        },
        {
            slNo: 10,
            name: 'Jayakrishnan',
            supervisor: 'Dr. Sreedevi',
            title: 'Machine learning',
            university: 'Vels University, Chennai',
            status: 'Registration completed'
        },
        {
            slNo: 11,
            name: 'Kavitha Niji',
            supervisor: 'Dr. L Jayakumar',
            title: 'Machine learning',
            university: 'Veltech, Chennai',
            status: 'Registration completed'
        },
        {
            slNo: 12,
            name: 'Manolekshmi',
            supervisor: 'Dr. S Koteeswaran',
            title: 'Machine learning',
            university: 'Veltech, Chennai',
            status: 'Registration completed'
        },
        {
            slNo: 13,
            name: 'Chinju M S',
            supervisor: 'Dr. Kribagiri',
            title: 'Pathological speech recognition',
            university: 'Annamalai university',
            status: 'Thesis submitted'
        },
        {
            slNo: 14,
            name: 'Sarika G',
            supervisor: 'Dr. S Palanikumar',
            title: 'Biomedical engineering',
            university: 'Annamalai university',
            status: 'Comprehensive viva completed'
        },
        {
            slNo: 15,
            name: 'Manju Kurean',
            supervisor: 'Dr. Rajalekshmi P',
            title: 'Machine learning',
            university: 'Karunya University',
            status: 'Course work theory completed'
        },
        {
            slNo: 16,
            name: 'Vishu',
            supervisor: 'Dr. Sivagnanan',
            title: 'Remote optimization based metamaterial',
            university: 'Annamalai university',
            status: 'Registration completed'
        },
        {
            slNo: 17,
            name: 'Sujatha S',
            supervisor: 'Dr. L Padma Suresh',
            title: 'Power electronics',
            university: 'Annamalai university',
            status: 'Registration completed'
        },
        {
            slNo: 18,
            name: 'Princy',
            supervisor: 'Dr. P D Sathya',
            title: 'Power electronics',
            university: 'Annamalai university',
            status: 'Registration completed'
        },
        {
            slNo: 19,
            name: 'Karthika',
            supervisor: 'Dr. Sheik Muhammad',
            title: 'Control system',
            university: 'Annamalai university',
            status: 'Registration completed'
        },
        {
            slNo: 20,
            name: 'Shyma',
            supervisor: 'Dr. Vrinda',
            title: 'Power electronics',
            university: 'Annamalai university',
            status: 'Registration completed'
        },
        {
            slNo: 21,
            name: 'Arun Baby Zachariah',
            supervisor: 'Dr. Harikrishna, Dr. Anjaneyulu',
            title: 'Capacity analysis of roundabouts',
            university: 'NIT, Calicut',
            status: 'Internal open presentation'
        },
        {
            slNo: 22,
            name: 'Vishnu Vijayan',
            supervisor: 'Dr. Jayakesh',
            title: 'Recycled aggregate',
            university: 'Amrutha University',
            status: 'Comprehensive viva completed'
        },
        {
            slNo: 23,
            name: 'Sreekumar R',
            supervisor: 'Dr P N Dileep',
            title: 'Optimisation of Green House Gas Emission Using Green Supply Chain Management',
            university: 'University of Kerala',
            status: 'Internal open presentation'
        }
    ];

    return (
        <div className="table-container">
             <div className='space3'></div>
            <h2>Research Scholars</h2>
            <table className="scholars-table">
                <thead>
                    <tr>
                        <th>Sl. No.</th>
                        <th>Name of student</th>
                        <th>Name of the supervisor</th>
                        <th>Title of the Thesis/Area</th>
                        <th>University</th>
                        <th>Current status</th>
                    </tr>
                </thead>
                <tbody>
                    {scholars.map((scholar) => (
                        <tr key={scholar.slNo}>
                            {/* Add data-label attributes for responsive display */}
                            <td data-label="Sl. No.">{scholar.slNo}</td>
                            <td data-label="Name of student">{scholar.name}</td>
                            <td data-label="Name of the supervisor">{scholar.supervisor}</td>
                            <td data-label="Title of the Thesis/Area">{scholar.title}</td>
                            <td data-label="University">{scholar.university}</td>
                            <td data-label="Current status">{scholar.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ResearchScholarsTable;