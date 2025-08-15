import React, { useEffect, useState } from 'react';
import './conferences.css';


import cnf from '../../assets/img_conferences/cnf.jpg';
import SRIM6187 from '../../assets/img_conferences/SRIM6187.JPG';
import ICCPCT23 from '../../assets/img_conferences/ICCPCT23.jpg';
import ICCPCT24 from '../../assets/img_conferences/ICCPCT24.jpg';
import ICCPCT023 from '../../assets/img_conferences/ICCPCT023.jpg';
import ICMCE2022 from '../../assets/img_conferences/ICMCE2022.jpg';
import icscs2018 from '../../assets/img_conferences/icscs2018.jpg';
import iccpct17 from '../../assets/img_conferences/iccpct17.jpg';
import icett16 from '../../assets/img_conferences/icett16.jpg';
import icett11 from '../../assets/img_conferences/icett11.jpg';

const slides = [
    { id: 1, image: cnf, caption: 'INTERNATIONAL CONFERENCES' },
    { id: 2, image: SRIM6187, caption: 'INTERNATIONAL CONFERENCES' },
    { id: 3, image: ICCPCT23, caption: 'INTERNATIONAL CONFERENCES' },
    { id: 4, image: ICCPCT24, caption: 'INTERNATIONAL CONFERENCES' },
    { id: 5, image: ICCPCT023, caption: 'INTERNATIONAL CONFERENCES' },
    { id: 6, image: ICMCE2022, caption: 'INTERNATIONAL CONFERENCES' },
    { id: 7, image: icscs2018, caption: 'INTERNATIONAL CONFERENCES' },
    { id: 8, image: iccpct17, caption: 'INTERNATIONAL CONFERENCES' },
    { id: 9, image: icett16, caption: 'INTERNATIONAL CONFERENCES' },
    { id: 10, image: icett11, caption: 'INTERNATIONAL CONFERENCES' },
];

const Conference = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [fade, setFade] = useState(true);
    const [isAutoPlay, setIsAutoPlay] = useState(true);

    const nextSlide = () => {
        setFade(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % slides.length);
            setFade(true);
        }, 400);
    };

    const prevSlide = () => {
        setFade(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
            setFade(true);
        }, 400);
    };

    const goToSlide = (index) => {
        if (index !== currentIndex) {
            setFade(false);
            setTimeout(() => {
                setCurrentIndex(index);
                setFade(true);
            }, 400);
        }
    };

    useEffect(() => {
        if (!isAutoPlay) return;

        const interval = setInterval(() => {
            nextSlide();
        }, 5000); 

        return () => clearInterval(interval);
    }, [isAutoPlay, currentIndex]); 
    const handleMouseEnter = () => setIsAutoPlay(false);
    const handleMouseLeave = () => setIsAutoPlay(true);

    return (
        <div className="conference-container">
            <div className='space'></div>
           
            <div className="hero-section">
                <div className="slideshow-container">
                    <div
                        className="fullscreen-slideshow"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                    >
                        <div className={`slide ${fade ? 'fade-in' : 'fade-out'}`}>
                            <img
                                src={slides[currentIndex].image}
                                alt={`Slide ${currentIndex + 1}`}
                                loading="lazy"
                            />
                            <div className="slide-overlay"></div>
                            <div className="caption-container">
                                <h1 className="main-caption">{slides[currentIndex].caption}</h1>
                                <p className="sub-caption">Excellence in Academic Conferences</p>
                            </div>
                        </div>

                        <button
                            className="nav prev"
                            onClick={prevSlide}
                            aria-label="Previous slide"
                        >
                            &#10094;
                        </button>
                        <button
                            className="nav next"
                            onClick={nextSlide}
                            aria-label="Next slide"
                        >
                            &#10095;
                        </button>

                        
                        <div className="slide-indicators">
                            {slides.map((_, index) => (
                                <button
                                    key={index}
                                    className={`indicator ${index === currentIndex ? 'active' : ''}`}
                                    onClick={() => goToSlide(index)}
                                    aria-label={`Go to slide ${index + 1}`}
                                ></button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Conferences Content */}
            <div className="conferences-content">
                <div className="section-header">
                    <h2>Our International Conferences</h2>
                    <p>Showcasing excellence in academic research and innovation</p>
                </div>

                {/* Conference Sections */}
                <div className="conf-section">
                    <div className="conf-image-container">
                        <picture>
                            <source media="(max-width: 768px)" srcSet={ICCPCT24} />
                            <img
                                src={ICCPCT24}
                                alt="ICCPCT 2024 Conference"
                                className="conf-image"
                                loading="lazy"
                            />
                        </picture>
                    </div>
                    <div className="conf-text">
                        <h3>ICCPCT 2024</h3>
                        <div className="conf-description">
                            <p>
                                Ms. A.V. Mercy, Deputy Project Director, GSLV, VSSC, delivered the chief guest address. Prof. Achuthsankar S. Nair, Former Professor, Computer Science, University of Kerala delivered the inaugural address. Ir. Dr. Chow Chee Onn, Associate Professor, Faculty of Engineering, University of Malaya, Prof. Jeevani W. Jayasinghe, Professor, Wayamba University of Sri Lanka, Dr. Bhalaji Natarajan, Principal, Rajalakshmi Institute of Technology, Chennai, participated in the inaugural function of the conference.
                            </p>
                            <p>
                                Dr. Shiny G, Principal, Government Engineering College, Bartonhill, Dr. Shamna H. R, Dean- International Affairs, Government Engineering College, Bartonhill, Trivandrum and the CAB convener IEEE, felicitates the inaugural function. This conference comprises three Keynote sessions addressed by resource persons from both industrial and academic domains.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="conf-section reverse">
                    <div className="conf-text">
                        <h3>ICCPCT 2023</h3>
                        <div className="conf-description">
                            <p>
                                Dr. Ajit Prabhu V, Chief Scientist, Kerala State Council for Science, Technology and Environment, Government of Kerala, accepted to deliver the chief guest address. Dr. Shalij P.R, Dean (Research), APJ Abdul Kalam Technological University, Kerala express his willingness to deliver the inaugural address.
                            </p>
                            <p>
                                Ir. Prof. Dr. Leong Wai Yie, Senior Professor, INTI International University, Malaysia, Dr. Damayanthi Herath, Professor, Department of Computer Engineering, University of Peradeniya, Sri Lanka, Dr. Swagatam Das, Professor, Electronics and Communication Sciences Unit, Indian Statistical Institute, Kolkata, Prof. Muhammed Kasim S, Chair, IEEE Kerala Section, Dr. Biju K., Professor, College of Engineering Munnar, Secretary, IEEE Kerala Section, has accepted to participate in the inaugural function of the conference. This conference comprises Five Keynote sessions to be addressed by resource persons from both industrial and academic domains.
                            </p>
                        </div>
                    </div>
                    <div className="conf-image-container">
                        <picture>
                            <source media="(max-width: 768px)" srcSet={ICCPCT023} />
                            <img
                                src={ICCPCT023}
                                alt="ICCPCT 2023 Conference"
                                className="conf-image"
                                loading="lazy"
                            />
                        </picture>
                    </div>
                </div>

                <div className="conf-section">
                    <div className="conf-image-container">
                        <picture>
                            <source media="(max-width: 768px)" srcSet={ICMCE2022} />
                            <img
                                src={ICMCE2022}
                                alt="ICMCE 2022 Conference"
                                className="conf-image"
                                loading="lazy"
                            />
                        </picture>
                    </div>
                    <div className="conf-text">
                        <h3>ICMCE 2022</h3>
                        <div className="conf-description">
                            <p>
                                1st International Conference on Material Science and Computational Engineering, ICMCE 2022, held in Kollam, Kerala, India, on November 17th and 18th 2022. This Conference is technically sponsored by Elsevier and AICTE. All selected and presented papers were published in Materials Today and AIP Proceedings.
                            </p>
                            <p>
                                Shri. Robin Tommy, Rapid Innovation Strategist, Coach, Digital Impact square delivered the keynote address, Mrs. Lekshmi Dinachandran, Research Editor, Book Reviewer, Science Communicator delivered the inaugural address. Dr. Reby Roy, Professor, Mechanical Engineering, TKM College of Engineering, Prof. Adel Al-Jumaily, Professor, Electrical Engineering, University of Technology Brunei delivered the keynote session. Prof. Nabisab Mujawar Mubarak, Professor, Faculty of Engineering, Universiti Teknologi Brunei, participated in the inaugural function of the conference.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="conf-section reverse">
                    <div className="conf-text">
                        <h3>ICSCS 2018</h3>
                        <div className="conf-description">
                            <p>
                                Springer International Conference on soft computing systems was held on 19th of April, 2018. HG Zachariah Mar Anthonios Metropolitan, Manager of BMCE lighted the traditional lamp. Dr. L. Padma Suresh, Principal BMCE & Conference chair, welcomed the gathering. Prof. Ganapati Panda, Professor, IIT Bhubaneswar was the chief guest.
                            </p>
                            <p>
                                Dr. Swagatam Das, Indian Statistical Institute, Kolkata, Dr. Mirtha Nelly Aldave, West Hartford, USA, Sri. Mihir Narayana Mohanty, Professor, Siksha 'O' Anusandhan, Odisha delivered the special addresses. The conference CD was released by Administrator of BMCE, Rev Fr Thomas Varghese. After the inaugural ceremony, Prof. Ganapati Panda and Dr. Swagatam Das delivered keynote addresses on Recent trends in Soft computing and applications and Deep machine learning- Foundation to future challenges respectively. About 434 papers were received and 139 papers were selected and presented. The best paper awards were presented in respective technical sessions.
                            </p>
                        </div>
                    </div>
                    <div className="conf-image-container">
                        <picture>
                            <source media="(max-width: 768px)" srcSet={icscs2018} />
                            <img
                                src={icscs2018}
                                alt="ICSCS 2018 Conference"
                                className="conf-image"
                                loading="lazy"
                            />
                        </picture>
                    </div>
                </div>

                <div className="conf-section">
                    <div className="conf-image-container">
                        <picture>
                            <source media="(max-width: 768px)" srcSet={iccpct17} />
                            <img
                                src={iccpct17}
                                alt="ICCPCT 2017 Conference"
                                className="conf-image"
                                loading="lazy"
                            />
                        </picture>
                    </div>
                    <div className="conf-text">
                        <h3>ICCPCT '17 (International Conference on Circuit, Power and Computing Technologies)</h3>
                        <div className="conf-description">
                            <p>
                                IEEE International conference on Circuit, Power and Computing Technologies was conducted on 20th and 21st of April 2017. HG Zachariah Mar Anthonios Metropolitan, Manager of BMCE lighted the traditional lamp. Dr. L Padma Suresh, Principal BMCE & Conference chair, welcomed the gathering. Sri Arul Jerald Prakash, Director, Priyadarshini Planetarium, TVM was the chief guest.
                            </p>
                            <p>
                                Dr. Swagatam Das, Indian Statistical Institute, Kolkata, Dr. Ishak Arris, University Putra Malaysia, Dr. Chandana Pereira, University of Ruhana, Sri Lanka, Prof Kim Kyung-tae, Hannam University South Korea delivered the special addresses. The conference CD was released by Administrator of BMCE, Rev Fr Thomas Varghese. After the inaugural ceremony, Dr. Ishak Arris and Prof Kim Kyung-tae delivered keynote addresses on Intelligent Energy efficient vehicle for sustainable mobility and 4 questions in digital image processing respectively. 569 papers were received and 241 papers were presented. The best paper awards were presented in respective technical sessions.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="conf-section reverse">
                    <div className="conf-text">
                        <h3>ICETT'16 (International Conference on Emerging Technology Trends)</h3>
                        <div className="conf-description">
                            <p>
                                The International conference on Emerging Technology Trends, sponsored by IEEE solid state circuits chapter, was conducted on 21st of October, 2016. The meeting started with the lighting of lamp by Manager of BMCE, H G Zachariah Mar Anthonios Metropolitan. Dr. L Padma Suresh, Principal BMCE & Conference chair, welcomed the gathering.
                            </p>
                            <p>
                                Dr M. Madheswaran, Chairman, IEEE India Council Chapter gave the chief guest address followed by special addresses by Dr. Sisil Kumaravadu, Professor, and Dr. Nattachote Rughthaicharoencheep. The conference CD was released by Administrator of BMCE Rev Fr Thomas Varghese. After the inaugural ceremony, Dr. Debabrata Sharma and Dr. Nattachote Rughthaicharoencheep delivered the keynote addresses on Analysis and Classification of Synthetic Radar Images and Distribution system planning and operation with distributed systems respectively. Around 400 papers were received and 144 papers were presented. The best paper awards were presented in respective technical sessions.
                            </p>
                        </div>
                    </div>
                    <div className="conf-image-container">
                        <picture>
                            <source media="(max-width: 768px)" srcSet={icett16} />
                            <img
                                src={icett16}
                                alt="ICETT 2016 Conference"
                                className="conf-image"
                                loading="lazy"
                            />
                        </picture>
                    </div>
                </div>

                <div className="conf-section">
                    <div className="conf-image-container">
                        <picture>
                            <source media="(max-width: 768px)" srcSet={cnf} />
                            <img
                                src={cnf}
                                alt="ICETT 2012 Conference"
                                className="conf-image"
                                loading="lazy"
                            />
                        </picture>
                    </div>
                    <div className="conf-text">
                        <h3>ICETT 2012</h3>
                        <div className="conf-description">
                            <p>
                                ICETT 2012, a mega two day conference at Hotel Beach Orchid, Kollam was held on 20th Feb and on 21st Feb 2012. This conference was hosted by BASELIOS MATHEWS II COLLEGE OF ENGINEERING, KOLLAM in association with PENTAGRAM RESEARCH CENTRE PVT LTD, HYDERABAD.
                            </p>
                            <p>
                                The main objective behind ICETT was the exchange of information between the great minds, making one and all sentient and updated about the advancement in the engineering field through presentations, vocalizations, vicarious experiences and through discussions between students, academicians, researchers, and professionals. The conference instigated with a prayer followed by the welcome address by Prof. Biji Kumar R [Organizing Chairman ICETT 2012], Presidential address by Prof. Dr. E Vasudevan Nampoothiri [Principal, BMCE], Inauguration by Rev. Fr. Thomas Varghese [Administrator, BMCE] thereafter it being chased by six edifying plenary sessions spilt equally in the two consecutive days.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="conf-section reverse">
                    <div className="conf-text">
                        <h3>ICETT - 2011: Pioneering a New Era</h3>
                        <div className="conf-description">
                            <p>
                                International Conference on Emerging Technology Trends (ICETT-2011) on Cloud Computing was a conference organized by BMCE. ICETT-2011 was globally recognized and endorsed by IJCA and Foundation of Computer Science (FCS). The major objective of ICETT-2011 was to create a vibrant, knowledge-rich environment by bringing together renowned personalities from various professional domains such as Scientists, Researchers, Academicians, Corporate & Industry Professionals, technically sound students as well as Entrepreneurs of various organizations all over the world.
                            </p>
                            <p>
                                Many Research papers presented at ICETT - 2011 were published in IJCA. Papers are available in the link <a href="http://www.ijcaonline.org/proceedings/icett" target="_blank" rel="noopener noreferrer">http://www.ijcaonline.org/proceedings/icett</a> for open access. More than 600 papers were presented by delegates from India and abroad. Plenary sessions were handled by Professors from foreign universities, IIT's, NIT's and experts from Microsoft, HP, IBM, VMware, Cisco, Dell, Wipro, Rittal, Intel, Pacific Controls and Schneider on Cloud Computing.
                            </p>
                        </div>
                    </div>
                    <div className="conf-image-container">
                        <picture>
                            <source media="(max-width: 768px)" srcSet={icett11} />
                            <img
                                src={icett11}
                                alt="ICETT 2011 Conference"
                                className="conf-image"
                                loading="lazy"
                            />
                        </picture>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Conference;