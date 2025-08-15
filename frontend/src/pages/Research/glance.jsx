import React, { useState, useEffect } from "react";
import './glance.css';
import bmceAboutBg from "../../assets/img_about/bmceaboutbg.jpg";
import IMG_3623 from "../../assets/img_about/IMG_3623.JPG";
import IMC1 from "../../assets/img_about/IMC1.jpg";

const objectives = [
    "1. Develop scientific research infrastructure along with sustaining the creative abilities of faculty and students and generating an appropriate climate leading to intellectual innovation",
    "2. Undertake co-ordinated, multidisciplinary research aimed at more effective global and societal responses towards frontier issues in science & technology",
    "3. Design fundamental and applied research to develop novel products and solutions to existing problems",
    "4. Support and develop distinctive competencies of faculty and students to build a new generation of researchers and entrepreneurs"
];

const Glance = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    // Check if device is mobile
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile);
        
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Auto-advance slides on mobile for better UX
    useEffect(() => {
        if (isMobile) {
            const interval = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % objectives.length);
            }, 4000);
            
            return () => clearInterval(interval);
        }
    }, [isMobile]);

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + objectives.length) % objectives.length);
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % objectives.length);
    };

    const getPoint = (offset) => {
        const index = (currentIndex + offset + objectives.length) % objectives.length;
        return objectives[index];
    };

    // Touch/swipe handling for mobile
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);

    const minSwipeDistance = 50;

    const onTouchStart = (e) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientY);
    };

    const onTouchMove = (e) => {
        setTouchEnd(e.targetTouches[0].clientY);
    };

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        const distance = touchStart - touchEnd;
        const isUpSwipe = distance > minSwipeDistance;
        const isDownSwipe = distance < -minSwipeDistance;

        if (isUpSwipe) {
            nextSlide();
        } else if (isDownSwipe) {
            prevSlide();
        }
    };

    return (
        <div className="glance-container">
            {/* Hero Section with Objectives */}
            <div className="hero-section" style={{ backgroundImage: `url(${bmceAboutBg})` }}>
                <div 
                    className="glass-card"
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                >
                    <h2 className="fancy-heading">Objectives</h2>

                    <div className="queue">
                        {!isMobile && (
                            <div className="queue-item small faded">{getPoint(-1)}</div>
                        )}
                        <div className="queue-item active">{getPoint(0)}</div>
                        {!isMobile && (
                            <div className="queue-item small faded">{getPoint(1)}</div>
                        )}
                    </div>

                    <div className="nav-buttons">
                        <button onClick={prevSlide} aria-label="Previous objective">
                            ⬆
                        </button>
                        <button onClick={nextSlide} aria-label="Next objective">
                            ⬇
                        </button>
                    </div>
                    
                    {/* Mobile pagination dots */}
                    {isMobile && (
                        <div style={{ 
                            display: 'flex', 
                            justifyContent: 'center', 
                            gap: '8px', 
                            marginTop: '15px' 
                        }}>
                            {objectives.map((_, index) => (
                                <div
                                    key={index}
                                    style={{
                                        width: '8px',
                                        height: '8px',
                                        borderRadius: '50%',
                                        backgroundColor: index === currentIndex ? '#80c7f3' : 'rgba(255,255,255,0.5)',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease'
                                    }}
                                    onClick={() => setCurrentIndex(index)}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Computer Vision Lab Section */}
            <div className="lab-section">
                <picture>
                    <source media="(max-width: 768px)" srcSet={IMC1} />
                    <img 
                        src={IMC1} 
                        alt="Computer Vision Research Laboratory at BMCE" 
                        className="lab-image"
                        loading="lazy"
                    />
                </picture>
                <div className="lab-text">
                    <h2>Computer Vision Research Laboratory</h2>
                    <p>
                        In association with leading Research Organization, Pentagram Research Centre, BMCE launched a Computer Vision Research Laboratory in order to help the faculty and students to do research and publish papers in the field of Signal and Image Processing. Video Image Processing, 3D Image Processing and Knowledge Based Image Processing are the core areas of Research.
                        <br /><br />
                        We are using Logical Image Processing System version 3.0, a collection of image processing tools developed using Visual C++ that works in Windows environment. The algorithms pertaining to most routines in this package have been developed in a novel logico-mathematical framework called Cellular Logic Array Processing (CLAP). This nontraditional paradigm advocates pattern-directed Search And Replace (SAR) techniques, guaranteeing speed and precision.
                    </p>
                </div>
            </div>

           
            {/* Final Section with Research Overview */}
            <div className="final-section">
                <div className="blue-card">
                    <h2>Research at a Glance</h2>
                    <p>
                        Research at BMCE aims to develop innovative solutions to the world's most daunting challenges. From addressing the requirements of tomorrow, BMCE's research efforts are enhanced through collaborations with leading research institutes and consortia around the world to provide cutting edge research activities.
                        <br /><br />
                        Living in a new-fangled atmosphere can be a taxing and sometimes off-putting experience, particularly for young students who are entering the Engineering College for the first time. Keeping these things in mind, BMCE provides all the basic facilities and support services on the campus to help students pursue their studies and research without any hindrance. 
                        <br /><br />
                        Services of the central library and computer center are some of the services that are heavily used by the students. All these central facilities are well equipped with the necessary infrastructure.
                    </p>
                </div>
                <div className="blue-card">
                    <h2>Research Regulations</h2>
                    <p>
                        It is important that for higher Research degrees such as Ph.D, the applicant has the choice of the area of research. It is equally beneficial if the Place of Research and the Research Supervisor are identified by the researcher themselves. Considering these factors, in the application format, the Place of Research and the Research Supervisor are required to be filled in by the candidates.
                        <br /><br />
                        KTU does not provide a list of Places of Research or names of Research Supervisors. The University reserves the right to verify the qualifications of the applicants and also the credentials of the proposed Place of Research and of the Research Supervisor. 
                        <br /><br />
                        Ph.D applicants are advised to contact the authorities of the affiliated Colleges and the prospective Research supervisors before filling in the applications. The stipulations regarding the qualifications of the candidate and the eligibility criteria to be the Place of Research and to be a Research Supervisor are given in the Ph.D Regulations which are published on the KTU website.
                    </p>
                </div>
            </div>
             {/* Policy and Council Section */}
            <div className="policy-section" style={{ backgroundImage: `url(${IMG_3623})` }}>
                <div className="transparent-card">
                    <h2>Research Policy</h2>
                    <ul>
                        <li>Provide a conducive environment for research and allocate infrastructural facilities.</li>
                        <li>Encourage and extend support to faculty and researchers from different disciplines that may lead into innovative product developments.</li>
                        <li>Insist on social responsibilities while pursuing research.</li>
                        <li>Promote research culture through teaching-learning process.</li>
                        <li>Collect and circulate information of potential funding agencies for financial assistance.</li>
                        <li>Document status of research activities, and research highlights.</li>
                        <li>Scrutinize and approve research proposals for submission to various funding agencies.</li>
                        <li>Organize workshops and awareness programs to inculcate research culture among faculty and prospective researchers.</li>
                    </ul>
                </div>
                <div className="card1">
                    <h2>Research Council</h2>
                    <p>
                        BMCE promotes research in the frontier areas of Science, Technology and Engineering. Research activities actively taken by faculty members of various departments of the college have been gaining momentum in the recent past. 
                        <br /><br />
                        Research projects are mainly aimed at solving rural and industrial problems and are being pursued with great importance. The council ensures strategic direction and oversight of all research initiatives.
                    </p>
                </div>
            </div>

        </div>
    );
};

export default Glance;