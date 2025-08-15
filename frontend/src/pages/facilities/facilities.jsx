// Library.jsx
import React from 'react';
import './facilities.css';

const Library = () => {
  return (
    <div className="facility-page">
      <section className="facility-hero">
        <div className="facility-hero-content">
          <h1>Library</h1>
          <p>Your gateway to knowledge and academic excellence</p>
        </div>
      </section>

      <section className="facility-content-section">
        <div className="facility-container">
          <div className="facility-content">
            <div className="facility-text">
              <h2>Central Library</h2>
              <p>Our state-of-the-art library houses a comprehensive collection of over 23,000 books from the best authors worldwide, covering various branches of Engineering & Technology, Management, and Humanities. The completely wooden furnished library is equipped with modern facilities and digital resources to support academic excellence and research activities.</p>
              
              <div className="facility-features">
                <h3>Library Collection</h3>
                <ul>
                  <li>Over 23,000 books from renowned international authors</li>
                  <li>More than 300 International and National Journals</li>
                  <li>Exclusive Microsoft, Wiley and WP book sections with complete collections</li>
                  <li>International and National Journal papers available in CDs and data repository</li>
                  <li>NPTEL digital archives and allied services access</li>
                  <li>Unlimited access to IEEE, ASCE, ASME, Springerlink and McGraw-Hill Journals</li>
                  <li>Proceedings from international conferences</li>
                  <li>Reference materials for seminar and project work</li>
                </ul>
              </div>

              <div className="facility-features">
                <h3>Library Sections & Facilities</h3>
                <ul>
                  <li>International and National Journals Section</li>
                  <li>Reference Section with comprehensive materials</li>
                  <li>Digital Library with e-resources</li>
                  <li>Online Journals reference section</li>
                  <li>Reading Room with comfortable seating</li>
                  <li>Document Scanning and Printing Facility</li>
                  <li>Automated book lending system with RFID technology</li>
                  <li>Reprographic facilities with Canon Digital copier</li>
                  <li>Dailies and weeklies section</li>
                  <li>Browsing Centre with 30 internet-enabled systems</li>
                </ul>
              </div>

              <div className="facility-features">
                <h3>Digital Resources & Platforms</h3>
                <ul>
                  <li>Knimbus e-library platform with 18,000+ e-journals and 85,000+ e-books</li>
                  <li>Mobile eLibrary App (mLibrary) for Android and iOS</li>
                  <li>DELNET database access with 79 lakh+ full text documents</li>
                  <li>National Digital Library membership (MHRD initiative)</li>
                  <li>World ebook library access with 30 lakh+ e-books</li>
                  <li>Access to Elsevier, ScienceDirect, Taylor and Francis publications</li>
                  <li>Multi-language support and interface</li>
                  <li>OPAC integration for physical book availability checking</li>
                </ul>
              </div>

              <div className="facility-features">
                <h3>Technology & Automation</h3>
                <ul>
                  <li>Fully automated services with RFID technology</li>
                  <li>LibSoft Windows-based software for all operations</li>
                  <li>2 Mbps 1:1 leased line Internet connectivity</li>
                  <li>Advanced transaction, query, and reporting systems</li>
                  <li>Network printer facilities for members</li>
                  <li>GPS-enabled mobile app integration</li>
                  <li>Systematic information retrieval system</li>
                  <li>24/7 digital access to online resources</li>
                </ul>
              </div>

              <div className="facility-timings">
                <h3>Library Timings & Services</h3>
                <p><strong>Working Hours:</strong> 8:30 AM - 5:00 PM</p>
                <p><strong>Internet Access:</strong> 8:30 AM - 5:00 PM</p>
                <p><strong>Membership:</strong> Open to all BMCE staff and students</p>
                <p><strong>Holidays:</strong> All government/college holidays applicable</p>
                <p><strong>Digital Resources:</strong> 24/7 access available</p>
              </div>

              <div className="facility-details">
                <h3>Special Services</h3>
                <p>The library encourages students to utilize digital archives and supplement their learning with NPTEL repositories and similar allied services. All final year students are required to refer to International and National Journal papers as part of their Seminar, Mini project, and Main project requirements. Our comprehensive digital content management ensures quality education through maximum utilization of e-resources.</p>
              </div>
            </div>
            <div className="facility-image">
              <div className="facility-image-container">
                <img 
                  src=""
                  alt="BMCE College Library Interior" 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="placeholder-image" style={{display: 'none'}}>Library Image</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};


// Laboratories.jsx
const Laboratories = () => {
  return (
    <div className="facility-page">
      <section className="facility-hero">
        <div className="facility-hero-content">
          <h1>Laboratories</h1>
          <p>Modern labs equipped with cutting-edge technology</p>
        </div>
      </section>

      <section className="facility-content-section">
        <div className="facility-container">
          <div className="facility-content">
            <div className="facility-text">
              <h2>Laboratory Facilities</h2>
              <p>Our well-equipped laboratories provide hands-on learning experiences across all engineering disciplines with modern equipment and technology.</p>
              
              <div className="facility-features">
                <h3>Available Laboratories</h3>
                <ul>
                  <li>Computer Science & Programming Labs</li>
                  <li>Electronics & Communication Labs</li>
                  <li>Mechanical Engineering Workshop</li>
                  <li>Civil Engineering Testing Labs</li>
                  <li>Physics & Chemistry Labs</li>
                  <li>Language Lab</li>
                  <li>CAD/CAM Lab</li>
                  <li>Electrical Machines Lab</li>
                </ul>
              </div>

              <div className="facility-details">
                <h3>Lab Specifications</h3>
                <p>All labs are equipped with modern instruments and follow safety protocols. Regular maintenance ensures optimal performance.</p>
              </div>
            </div>
            <div className="facility-image">
              <div className="facility-image-container">
                <img 
                  src="/images/laboratory.jpg" 
                  alt="College Laboratory" 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="placeholder-image" style={{display: 'none'}}>Laboratories Image</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Hostels.jsx
const Hostels = () => {
  return (
    <div className="facility-page">
      <section className="facility-hero">
        <div className="facility-hero-content">
          <h1>Hostels</h1>
          <p>Comfortable and secure accommodation for students</p>
        </div>
      </section>

      <section className="facility-content-section">
        <div className="facility-container">
          <div className="facility-content">
            <div className="facility-text">
              <h2>Hostel Accommodation</h2>
              <p>Comfortable and secure accommodation facilities for both boys and girls with all necessary amenities for a conducive living environment.</p>
              
              <div className="facility-features">
                <h3>Hostel Amenities</h3>
                <ul>
                  <li>Separate hostels for boys and girls</li>
                  <li>24/7 security and warden supervision</li>
                  <li>Wi-Fi connectivity throughout</li>
                  <li>Common rooms and recreation areas</li>
                  <li>Laundry facilities</li>
                  <li>Study rooms</li>
                  <li>Mess facility</li>
                  <li>Medical aid availability</li>
                </ul>
              </div>

              <div className="facility-details">
                <h3>Accommodation Details</h3>
                <p>Rooms are available in single, double, and triple occupancy. All rooms are furnished with necessary furniture and storage facilities.</p>
              </div>
            </div>
            <div className="facility-image">
              <div className="facility-image-container">
                <img 
                  src="/images/hostel.jpg" 
                  alt="College Hostel" 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="placeholder-image" style={{display: 'none'}}>Hostels Image</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Cafeteria.jsx
const Cafeteria = () => {
  return (
    <div className="facility-page">
      <section className="facility-hero">
        <div className="facility-hero-content">
          <h1>Cafeteria</h1>
          <p>Nutritious meals and refreshments for the campus community</p>
        </div>
      </section>

      <section className="facility-content-section">
        <div className="facility-container">
          <div className="facility-content">
            <div className="facility-text">
              <h2>Dining Facilities</h2>
              <p>Our spacious cafeteria serves nutritious and delicious meals with a variety of options to cater to different tastes and dietary requirements.</p>
              
              <div className="facility-features">
                <h3>Cafeteria Services</h3>
                <ul>
                  <li>Hygienic food preparation</li>
                  <li>Variety of vegetarian and non-vegetarian options</li>
                  <li>Snacks and beverages available</li>
                  <li>Comfortable seating for 300+ students</li>
                  <li>Affordable pricing</li>
                  <li>Daily fresh meals</li>
                  <li>Special dietary accommodations</li>
                  <li>Clean and modern kitchen</li>
                </ul>
              </div>

              <div className="facility-timings">
                <h3>Meal Timings</h3>
                <p><strong>Breakfast:</strong> 7:30 AM - 9:30 AM</p>
                <p><strong>Lunch:</strong> 12:00 PM - 2:00 PM</p>
                <p><strong>Snacks:</strong> 4:00 PM - 6:00 PM</p>
                <p><strong>Dinner:</strong> 7:00 PM - 9:00 PM</p>
              </div>
            </div>
            <div className="facility-image">
              <div className="facility-image-container">
                <img 
                  src="/images/cafeteria.jpg" 
                  alt="College Cafeteria" 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="placeholder-image" style={{display: 'none'}}>Cafeteria Image</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Transportation.jsx
const Transportation = () => {
  return (
    <div className="facility-page">
      <section className="facility-hero">
        <div className="facility-hero-content">
          <h1>Transportation</h1>
          <p>Safe and reliable transport services for students and staff</p>
        </div>
      </section>

      <section className="facility-content-section">
        <div className="facility-container">
          <div className="facility-content">
            <div className="facility-text">
              <h2>Transport Services</h2>
              <p>Reliable and safe transportation services connecting the college to various parts of the city, ensuring convenient commute for students and staff.</p>
              
              <div className="facility-features">
                <h3>Transport Features</h3>
                <ul>
                  <li>Fleet of well-maintained buses</li>
                  <li>Multiple routes covering major areas</li>
                  <li>Experienced and licensed drivers</li>
                  <li>GPS tracking for safety</li>
                  <li>Affordable transportation fees</li>
                  <li>Regular maintenance schedules</li>
                  <li>Emergency contact system</li>
                  <li>Comfortable seating</li>
                </ul>
              </div>

              <div className="facility-details">
                <h3>Route Information</h3>
                <p>Buses operate on fixed schedules with routes covering major residential areas and transport hubs in the city.</p>
              </div>
            </div>
            <div className="facility-image">
              <div className="facility-image-container">
                <img 
                  src="/images/transportation.jpg" 
                  alt="College Bus Transportation" 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="placeholder-image" style={{display: 'none'}}>Transportation Image</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// MedicalCenter.jsx
const MedicalCenter = () => {
  return (
    <div className="facility-page">
      <section className="facility-hero">
        <div className="facility-hero-content">
          <h1>Medical Center</h1>
          <p>Healthcare services for the campus community</p>
        </div>
      </section>

      <section className="facility-content-section">
        <div className="facility-container">
          <div className="facility-content">
            <div className="facility-text">
              <h2>Healthcare Facility</h2>
              <p>On-campus medical facility providing primary healthcare services and emergency medical assistance to students and staff members.</p>
              
              <div className="facility-features">
                <h3>Medical Services</h3>
                <ul>
                  <li>Qualified medical officer on duty</li>
                  <li>First aid and emergency care</li>
                  <li>Basic medical equipment and supplies</li>
                  <li>Health checkup facilities</li>
                  <li>Tie-up with nearby hospitals for emergencies</li>
                  <li>Medicine dispensary</li>
                  <li>Health awareness programs</li>
                  <li>Vaccination services</li>
                </ul>
              </div>

              <div className="facility-timings">
                <h3>Medical Center Timings</h3>
                <p><strong>Monday to Friday:</strong> 9:00 AM - 5:00 PM</p>
                <p><strong>Saturday:</strong> 9:00 AM - 1:00 PM</p>
                <p><strong>Emergency:</strong> 24/7 Contact Available</p>
              </div>
            </div>
            <div className="facility-image">
              <div className="facility-image-container">
                <img 
                  src="/images/medical-center.jpg" 
                  alt="College Medical Center" 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="placeholder-image" style={{display: 'none'}}>Medical Center Image</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Export all components
export { Library, Laboratories, Hostels, Cafeteria, Transportation, MedicalCenter };