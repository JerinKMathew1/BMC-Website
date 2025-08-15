import React from 'react';
import './patent.css';

const patentData = [

    {
        "slNo": 1,
        "inventors": "Dr. L Padma Suresh",
        "title": "Optimize Switching Angle Modulation Scheme for Asymmetrical Cascaded H Bridge Multi-Level Inverters",
        "filedDate": "29/03/2022",
        "grantedDate": "08/04/2022",
        "appNo": "202241018086A",
        "status": "Published"
    },
    {
        "slNo": 2,
        "inventors": "Dr. L Padma Suresh, Dr. Gouri MS",
        "title": "An Innovative Deep Learning Approach to Access Renal Cell Tumor using CT Approach",
        "filedDate": "14/09/2022",
        "grantedDate": "23/09/2022",
        "appNo": "202241052446A",
        "status": "Published"
    },
    {
        "slNo": 3,
        "inventors": "Dr. L Padma Suresh",
        "title": "Efficient Video Coding Using Multi-Resolution Techniques",
        "filedDate": "02/06/2022",
        "grantedDate": "10/06/2022",
        "appNo": "202241031569",
        "status": "Published"
    },
    {
        "slNo": 4,
        "inventors": "Dr. L Padma Suresh, Dr. S H Krishnaveni, Dr. Gouri M S, Prof. Dennise Mathew",
        "title": "A New Quantum Computing Error Correction Approach to Drug Discovery Using Protein Mutation and Supersymmetry",
        "filedDate": "26/01/2024",
        "grantedDate": "26/02/2024",
        "appNo": "202441013722",
        "status": "Published"
    },
    {
        "slNo": 5,
        "inventors": "Dr. L Padma Suresh, Dr. S H Krishnaveni, Dr. Gouri M S, Prof. Dennise Mathew",
        "title": "A New Quantum Machine Learning Approach to Identify Natural Calamities and Environmental Issues",
        "filedDate": "22/02/2024",
        "grantedDate": "22/03/2024",
        "appNo": "202441022119",
        "status": "Published"
    },
    {
        "slNo": 6,
        "inventors": "Dr. Jaya Shankar",
        "title": "ICT as a Tool for Capacity Building of Teachers",
        "filedDate": "29/11/2022",
        "grantedDate": "27/12/2022",
        "appNo": "202241069321",
        "status": "Published"
    },
    {
        "slNo": 7,
        "inventors": "Dr. Jaya Shankar",
        "title": "Computing Device for Human Resource Management and Work Allocation",
        "filedDate": "08/08/2024",
        "grantedDate": "27/09/2024",
        "appNo": "6383427",
        "status": "Published"
    },
    {
        "slNo": 8,
        "inventors": "Dr. Jaya Shankar",
        "title": "Computing device for work allocation in exam office to assort invigilation duties",
        "filedDate": "21/11/2024",
        "grantedDate": "30/11/2024",
        "appNo": "6406115",
        "status": "Published"
    }


];

export default function PatentTable() {
    return (
        <div className="table-container">
         
            <table className="patent-table">
                <thead>
                    <tr>
                        <th>Sl.No</th>
                        <th>Inventor(s) Name</th>
                        <th>Title of the Patent</th>
                        <th>Patent Filed Date</th>
                        <th>Patent Published / Granted Date</th>
                        <th>Patent Application No</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {patentData.map((row) => (
                        <tr key={row.slNo}>
                            <td>{row.slNo}</td>
                            <td>{row.inventors}</td>
                            <td>{row.title}</td>
                            <td>{row.filedDate}</td>
                            <td>{row.grantedDate}</td>
                            <td>{row.appNo}</td>
                            <td>{row.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
