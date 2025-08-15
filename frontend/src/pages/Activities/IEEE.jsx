import React, { useEffect, useState } from "react";
import bulbImage from "../../assets/bulb.jpg";
import paperImage from "../../assets/paper.jpg";
import "./IEEE.css";

const navigationItems = ["Overview", "Events"];

const IEEE = () => {
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <>
      {/* ✅ Full-width banner */}
      <div className="banner-background">
        <h1 className="main-text">
          INSTITUTE OF ELECTRICAL AND ELECTRONICS ENGINEERS
        </h1>
      </div>

      <div className="ieee-main-container">
        {/* Left content */}
        <div className="ieee-content">
          <div className="afterbanner-container reverse">
            <div className="afterbanner-right">
              {activeTab === "overview" && (
                <>
                  <h2 id="overview" className="afterbanner-founder">
                    Overview
                  </h2>
                  <h3 className="afterbanner-headingieee">
                    <br></br>
                    Innovation & Entrepreneurship Development Cell
                  </h3>
                  <p className={`afterbanner-description ${visible ? "visible" : ""}`}>
                    The Institute of Electrical and Electronics Engineers (IEEE) is the world's
                    largest technical professional organization dedicated to advancing technology
                    for the benefit of humanity. IEEE fosters innovation through research, publications,
                    conferences, and standards development, creating a global platform for engineers
                    and technologists to collaborate and share knowledge. With a mission to inspire
                    and educate individuals in the field of technology, IEEE provides networking
                    opportunities, resources, and tools that contribute to professional growth and
                    global technological advancements.
                  </p>
                  <h3 className="afterbanner-headingieee">IEEE SB BMCE</h3>
                  <p className={`afterbanner-description ${visible ? "visible" : ""}`}>
                    IEEE SB BMCE (IEEE Student Branch of Baselios Mathews II College of Engineering)
                    was established on 13th July 2022 and operates under IEEE Region 10 (R10), Kerala
                    Section, Travancore Hub. The student branch has been an active platform for students
                    passionate about technology, innovation, and professional development. Since its
                    inception, IEEE SB BMCE has significantly contributed to building a vibrant technical
                    community, fostering collaboration, and encouraging students to participate in
                    industry-relevant initiatives. With a steadily growing membership, currently
                    exceeding 85 student members, the branch remains committed to providing technical
                    exposure and professional skill enhancement through its various events and activities.
                    IEEE SB BMCE has successfully organized multiple conferences, seminars, training
                    sessions, and workshops, providing students with numerous opportunities to enhance
                    their technical expertise and stay updated with the latest technological advancements.
                    The IEEE Computer Society Student Chapter, an integral part of the branch, has been
                    instrumental in promoting research, software development, and participation in coding
                    competitions and technical discussions. Through various interactive sessions,
                    technical talks, and hands-on training programs, the student branch has ensured that
                    its members gain practical knowledge and experience, bridging the gap between
                    theoretical learning and real-world applications. Guided by Prof. Vishu V, the IEEE
                    Student Branch Counsellor and Dr. Gouri M S, the IEEE Computer Society Chapter Advisor,
                    the branch has made a substantial impact on the student community. IEEE SB BMCE has
                    played a crucial role in empowering students and fostering their growth in the technical
                    domain. By bridging the gap between academia and industry, the branch has enabled
                    students to engage with professionals and experts, enhancing their leadership skills
                    and expanding their professional networks. The continuous efforts of IEEE SB BMCE in
                    organizing skill-building initiatives have significantly contributed to the technical
                    excellence and innovation culture within the institution.
                  </p>
                </>
              )}

              {activeTab === "events" && (
                <>
                  <h2 id="events" className="afterbanner-founder">Events</h2>
                  <br></br>
                  <div className="events-table-container">
  <div className="events-table-container">
  <table className="events-table">
    <thead>
      <tr>
        <th>Sl. No.</th>
        <th>Event Name</th>
        <th>Resource Person/Guest</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      {[
        { name: 'Code Frenzy 2.0 Coding Competition', guest: 'IEEE Members', date: '11/02/2025' },
        { name: 'Workshop on Foundations of Coding', guest: 'Joshua Abraham, 4th Year CSE Student', date: '10/02/2025' },
        { name: 'Workshop On Resume Building', guest: 'Prof. Dennise Mathew, Vice Principal, BMCE', date: '01/02/2025' },
        { name: 'Workshop on Data Analysis with Excel', guest: 'Ivin Saji, 3rd Year CSE Student', date: '31/01/2025' },
        { name: 'Workshop on Web Development', guest: 'Gowdham Krishna M.M, 3rd Year CSE', date: '23/10/2025' },
        { name: 'IEEE SB BMCE Committee Selection 2024', guest: 'IEEE Members', date: '09/10/2024' },
        { name: 'Seminar on Introduction to Blockchain', guest: 'Ivin Saji, 3rd Year CSE Student', date: '09/10/2024' },
        { name: 'IEEE Executive Committee Training 2024', guest: 'Dr. Vishnukumar S., Former Chair, IEEE Computer Society Kerala Chapter', date: '04/10/2024' },
        { name: 'Seminar on Deep Learning in Medical Applications', guest: 'Dr. Deepak Mishra, Assistant Professor, IIST Trivandrum', date: '03/10/2024' },
        { name: 'IEEE SB BMCE Orientation for First-Year Students', guest: 'IEEE Members', date: '03/09/2024' },
        { name: 'IEEE Sponsored International Conference on Circuit Power and Computing Technologies (ICCPCT 2024)', guest: 'Dr. Bhalaji Natarajan – Rajalakshmi Institute of Technology,', date: '08/08/2024' },
        { name: 'World Space Week Celebration', guest: 'Mrs. Gifty Benjamin, Scientist, ISRO', date: '04/10/2023' },
        { name: 'IEEE Sponsored International Conference on Circuit Power and Computing Technologies (ICCPCT 2023)', guest: 'Dr. Swagatam Das – Professor, Electronics and Communication Sciences Unit, Indian Statistical Institute, Kolkata ', date: '10/08/2023' },
        { name: 'Workshop on INDUSTRY REVOLUTION 4.0', guest: 'Mr. KRISHNAN UNNI, Founder CEO & Managing Director Acutro Technologies.', date: '22/09/2022' },
        { name: 'IEEE Student Branch Inauguration', guest: 'Mr. Muhammed Kasim S (Vice Chair, IEEE Kerala Section)', date: '13/07/2022' },
      ].map((event, index) => (
        <tr key={index}>
          <td>{index + 1}</td>
          <td>{event.name}</td>
          <td>{event.guest}</td>
          <td>{event.date}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

</div>

                </>
              )}
            </div>
          </div>
        </div>

        {/* Right index navigation */}
        <div className="ieee-index">
          <div className="navigation-card">
            <div className="navigation-list">
              {navigationItems.map((item, idx) => (
                <button
                  key={idx}
                  className={`navigation-button ${activeTab.toLowerCase() === item.toLowerCase() ? "active" : ""}`}
                  onClick={() => setActiveTab(item.toLowerCase())}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default IEEE;
