import React, { useState } from "react";
import "./nss.css";
import bannerImg from "../../assets/nssbanner.png";
import logoImg from "../../assets/nssnewlogo.png";
import img1 from "../../assets/darshana.png";
import img2 from "../../assets/nssgrpimage.png";
import imgFull from "../../assets/nssgrpimage2.png";

// Campus programme images
import campusImg1 from "../../assets/nssgallery/img1.jpg";
import campusImg2 from "../../assets/nssgallery/img2.jpg";
import campusImg3 from "../../assets/nssgallery/img3.jpg";
import campusImg4 from "../../assets/nssgallery/img4.jpg";
import campusImg5 from "../../assets/nssgallery/img5.jpg";
import campusImg6 from "../../assets/nssgallery/img6.jpg";
import campusImg7 from "../../assets/nssgallery/img9.jpg";
import campusImg8 from "../../assets/nssgallery/img8.jpg";
import campusImg9 from "../../assets/nssgallery/img7.jpg";

// Volunteer secretaries images
import secretaryImg1 from "../../assets/sec1.jpeg"; // Replace with correct image
import secretaryImg2 from "../../assets/sec2.jpeg"; // Replace with correct image

const NSS = () => {
  const [activeSection, setActiveSection] = useState("Overview");
  const [selectedImage, setSelectedImage] = useState(null);

  const openImage = (src, caption) => {
    setSelectedImage({ src, caption });
  };

  const closeImage = () => {
    setSelectedImage(null);
  };

  const sectionContent = {
    Overview: (
      <>
        <h3 className="nss-heading">National Service Scheme</h3>
        <p className="nss-description">
          The National Service Scheme (NSS) is a Central Sector Scheme of the Government of India,
          Ministry of Youth Affairs & Sports. It provides opportunities to students to engage in
          various community service activities, fostering leadership and social awareness.
        </p>
        <div className="nss-images">
          <img src={img1} alt="NSS Activity 1" />
          <img src={img2} alt="NSS Activity 2" />
        </div>
        <div className="nss-full-image">
          <img src={imgFull} alt="NSS Full Activity" className="equal-height-img" />
        </div>
        <button className="nss-more-btn">View More</button>
      </>
    ),

    "Campus Programmes": (
      <>
        <h3 className="nss-heading">Campus Programmes</h3>

        <div className="gallery">
          {[
            { img: campusImg1, caption: "Teachers Day" },
            { img: campusImg2, caption: "Stem Cell Collection" },
            { img: campusImg3, caption: "Organ Donation Info Session" },
            { img: campusImg4, caption: "Women's Day Celebration" },
            { img: campusImg5, caption: "Independence Day Celebration" },
            { img: campusImg6, caption: "Volunteer's Day Celebration" },
            { img: campusImg7, caption: "International Yoga Day" },
            { img: campusImg8, caption: "Anti Drug Awareness Class" },
            { img: campusImg9, caption: "World Coconut Day" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="gallery-item"
              onClick={() => openImage(item.img, item.caption)}
            >
              <img src={item.img} alt={item.caption} />
              <p className="gallery-caption">{item.caption}</p>
            </div>
          ))}
        </div>

        {selectedImage && (
          <div className="image-modal" onClick={closeImage}>
            <span className="close-btn" onClick={closeImage}>&times;</span>
            <img
              className="modal-content"
              src={selectedImage.src}
              alt={selectedImage.caption}
            />
            <p className="modal-caption">{selectedImage.caption}</p>
          </div>
        )}
      </>
    ),

  "Volunteer Secretaries": (
  <>
    <h3 className="nss-heading">Volunteer Secretaries 2025-26</h3>
    <div className="secretaries-container">
      <div className="secretary-card">
        <img src={secretaryImg1} alt="Secretary 1" className="secretary-photo" />
        <p className="secretary-name">Gowri</p>
        <p className="secretary-position">General Secretary</p>
      </div>
      <div className="secretary-card">
        <img src={secretaryImg2} alt="Secretary 2" className="secretary-photo" />
        <p className="secretary-name">Bigin</p>
        <p className="secretary-position">Assistant Secretary</p>
      </div>
    </div>
  </>
),


    "Achievements": (
  <>
    <h3 className="nss-heading">Achievements</h3>
    <p className="nss-description">
      Below are some of the notable achievements of our NSS volunteers over the years. These milestones reflect the dedication, teamwork, and leadership of our members in serving the community. Each event stands as a testament to our ongoing commitment towards social welfare, environmental sustainability, and national development.
    </p>

    <table className="nss-table">
      <thead>
        <tr>
          <th>Sl No</th>
          <th>Award/Appreciation</th>
          <th>Academic Year</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Special Appreciation - Best Program Officer & Unit, Kerala State NSS Awards</td>
          <td>2022-2023</td>
        </tr>
        <tr>
          <td>2</td>
          <td>Special Appreciation - Best Program Officer & Unit - APJ AKTU NSS Cell Awards</td>
          <td>2022-2023</td>
        </tr>
        <tr>
          <td>3</td>
          <td>Best Program Officer & Unit - APJ AKTU NSS Cell Awards</td>
          <td>2021-2022</td>
        </tr>
        <tr>
          <td>4</td>
          <td>Best Volunteer - APJ AKTU NSS Cell Awards</td>
          <td>2020-2021</td>
        </tr>
        <tr>
          <td>5</td>
          <td>Special Appreciation - APJ AKTU NSS Cell Awards</td>
          <td>2020-2021</td>
        </tr>
      </tbody>
    </table>
  </>
),


"National Camp": (
  <>
    <h3 className="nss-heading">National Camp</h3>
    <p className="nss-description">
      Our volunteers actively participate in National Service Scheme camps held across the country, fostering cultural exchange, leadership, and community development. These camps provide an excellent platform for students to interact with peers from different regions, understand diverse cultures, and work collectively towards social causes. Activities include awareness programs, skill-building workshops, environmental conservation drives, and health campaigns. National Camps not only build confidence and teamwork but also inspire participants to contribute meaningfully to the nation’s progress.
    </p>
    <table className="nss-table">
      <thead>
        <tr>
          <th>Sl No</th>
          <th>Event</th>
          <th>Role</th>
          <th>Year</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Republic Day Parade Camp, New Delhi</td>
          <td>Contingent Leader</td>
          <td>2023</td>
        </tr>
        <tr>
          <td>2</td>
          <td>South Zone Pre -Rd Camp, Kerala</td>
          <td>Contingent Leader</td>
          <td>2022</td>
        </tr>
        <tr>
          <td>3</td>
          <td>National Integration Camp, Peermedu</td>
          <td>Camp Coordinator</td>
          <td>2022</td>
        </tr>
        <tr>
          <td>4</td>
          <td>National Youth Festival, Puducherry</td>
          <td>Contingent Leader</td>
          <td>2022</td>
        </tr>
        <tr>
          <td>5</td>
          <td>National Integration Camp, Coimbatore</td>
          <td>Contingent Leader</td>
          <td>2021</td>
        </tr>
      </tbody>
    </table>
  </>
),

  };

  return (
    <div className="nss-page">
      <div className="nss-banner" style={{ backgroundImage: `url(${bannerImg})` }}>
        <div className="nss-banner-overlay">
          <h2 className="nss-banner-title">National Service Scheme</h2>
          <p className="nss-banner-subtitle">"Not Me, But You”</p>
        </div>
      </div>

      <div className="nss-content container">
        <div className="nss-left">
          <img src={logoImg} alt="NSS Logo" className="nss-logo" />
          <p className="nss-quote">
            “Serving society with heart and hands, shaping a better tomorrow—together we grow, together we serve.”
          </p>

          <div className="nss-index">
            <h4 className="nss-subheading" style={{ textAlign: "center" }}>Index</h4>
            {Object.keys(sectionContent).map((section) => (
              <button
                key={section}
                className={`nss-index-btn ${activeSection === section ? "active" : ""}`}
                onClick={() => setActiveSection(section)}
              >
                {section}
              </button>
            ))}
          </div>
        </div>

        <div className="nss-right">
          {sectionContent[activeSection]}
        </div>
      </div>
    </div>
  );
};

export default NSS;
