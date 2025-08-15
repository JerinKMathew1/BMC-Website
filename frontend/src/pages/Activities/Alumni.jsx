import React, { useEffect, useState } from "react";
import "./Alumni.css";
import bannerImg from "../../assets/bmce 2.jpg";

// Import 5 gallery images
import galleryImg1 from "../../assets/Alumni1.jpg";
import galleryImg2 from "../../assets/Alumni2.jpg";
import galleryImg3 from "../../assets/Alumni3.jpg";
import galleryImg4 from "../../assets/Alumni4.jpg";
import galleryImg5 from "../../assets/Alumni5.jpg";

const navigationItems = ["Overview", "Gallery"];

const Alumni = () => {
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [modalImg, setModalImg] = useState(null); // For clicked image

  useEffect(() => {
    setVisible(true);
  }, []);

  const openModal = (img) => setModalImg(img);
  const closeModal = () => setModalImg(null);

  return (
    <>
      {/* ✅ Banner */}
      <div className="banner-container" style={{ backgroundImage: `url(${bannerImg})` }}>
        <h1 className="banner-text">Alumni Association</h1>
      </div>

      <div className="ieee-main-container">
        {/* ✅ Left Content */}
        <div className="ieee-content">
          <div className="afterbanner-container reverse">
            <div className="afterbanner-right">
              {activeTab === "overview" && (
                <>
                  <h2 id="overview" className="afterbanner-founder">Overview</h2>
                  <br></br>
                  <p className={`afterbanner-description ${visible ? "visible" : ""}`}>
                    Baselios Mathews II College of engineering is having a well organized and active alumni association. The association was registered under "Travancore/Cochin Literary, scientific and charitable societies Act (Act XII of 1955)" with register number 152/07, signed under Kollam district registrar on the date 14th of March 2007. In the year 2015 a UAE chapter of BMCE alumni association is formed.

For the past 12 years alumni association meeting was successfully held on behalf of alumni association BMCE. In the year 2016-17,17-18, 18-19, 19-20, UAE alumni chapter meet has also been held. Every year the final year pass out alumni's are contributing an amount to the association, as subscription fees for the welfare activities and for conducting alumni meets. Apart from that, our association is focusing on well being of the members of the alumni and the improvement of standard of college, college placement division. In the years 2017-18, on behalf of alumni association, placement cell has arranged Soft Skill development program for the last year students. The Resource person was Ms. Mary Amritha, Project Manager, UST global, and Trivandrum. The main aim of the program is to prepare the students for group discussions and interviews. Another program was conducted by Dr. G Madhavan Nair in the year 2015,which mainly aims the motivation for the engineers. The program was a great success and for the past 3 years placement of BMCE is in an accelerating pace.

Apart from that BMC UAE chapter has given a helping hand to one of our family member who was suffering from blood cancer. They made the effort to collect an amount of, 2 lakh rupees and handed it to the parents of our alumni.

Our alumni association is focusing mainly on well being of alumni's and career development of students of BMCE, since the competition on engineering field is increasing as the years pass by . We hope everything will go as planned.
                  </p>
                </>
              )}

              {activeTab === "gallery" && (
                <>
                  <h2 id="gallery" className="afterbanner-founder">Gallery</h2>
                  <div className="gallery-section">
                    <div className="gallery-grid">
                      {[galleryImg1, galleryImg2, galleryImg3, galleryImg4, galleryImg5].map((img, index) => (
                        <div className="gallery-item" key={index}>
                          <img
                            src={img}
                            alt={`Gallery ${index + 1}`}
                            className="gallery-image"
                            onClick={() => openModal(img)}
                            style={{ cursor: "pointer" }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* ✅ Right Navigation */}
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

      {/* ✅ Full Image Modal */}
      {modalImg && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content">
            <img src={modalImg} alt="Full View" />
          </div>
        </div>
      )}
    </>
  );
};

export default Alumni;
