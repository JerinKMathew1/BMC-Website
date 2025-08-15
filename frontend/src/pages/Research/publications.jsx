
import React, { useState } from 'react';
import './publications.css';
import bmceAboutBg from "../../assets/img_about/bmceaboutbg.jpg";


const journalData2024 = [
    {
        "id": 1,
        "title": "Programming in C - Second Edition",
        "authors": "Dr. Jaya Shankar",
        "department": "CSE",
        "journal": "DL Publications (Book)",
        "year": 2025,
        "ISBN_ISSN": "ISBN: 978-93 -91884 -85-7",

    },
    {
        "id": 2,
        "title": "Basic Electrical and Electronics Engineering",
        "authors": "Priya A Geevarghese",
        "department": "",
        'journal': "Owl Books",
        "year": 2025,
        "ISBN_ISSN": "",

    },
    {
        "id": 3,
        "title": "Unleashing Business Growth Potential Through Advanced Analytics and Predictive Model Driven by Artificial Intelligence	",
        "authors": "	Dr. L.Padmasuresh",
        "department": "	CSE	 ",
        "journal": "ICSTEM",
        "year": 2024,
        "ISBN_ISSN": "",

    },
    {
        "id": 4,
        "title": "Literature survey on face recognition of occluded faces",
        "authors": "7th International Conference on Circuit Power and Computing Technologies (ICCPCT)",
        "department": "	CSE	 ",
        "journal": "ICSTEM",
        "year": 2024,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        "id": 5,
        "title": "Design and Implementation of a LoRa-Based Remote Health Monitoring System with Emergency Alert Capabilities	",
        "authors": "	Dr. L.Padmasuresh",
        "department": "	CSE	 ",
        "journal": "7th International Conference on Circuit Power and Computing Technologies (ICCPCT)",
        "year": 2024,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        "id": 6,
        "title": "Slurry Infiltrated Low-Quality Construction and Demolition Coarse Aggregate Waste in Concrete–A Sustainable Construction.",
        "authors": " 	Vishnu  Vijayan",
        "department": "CE",
        "journal": "	Materials Research Express ",
        "year": 2024,
        "ISBN_ISSN": "",
        "doi": "10.1088/ 2053-1591/ ad6afc"

    },
    {
        "id": 7,
        "title": "An Effective Book Recommendation System using Weighted Alternating Least Square (WALS) Approach		 	",
        "authors": "	Kavitha V K",
        "department": "CSE",
        "journal": "IJCSA",
        "year": 2024,
        "ISBN_ISSN": "",
        "doi": "10.14569/IJACS A.2024 .0150463"

    },
    {
        "id": 8,
        "title": "Decentralized AI for Edge Devices with Federated Learning in the Internet of Things",
        "authors": "	Dr.Gouri M.S",
        "department": "CSE",
        "journal": "IEEE Xplore",
        "year": 2024,
        "ISBN_ISSN": "",
        "doi": "10.1109/ ICSES60034. 2023.1046532"

    },
    {
        "id": 9,
        "title": "Data Analytics Using Machine Learning For Cyber Security Safeguards Individual Privacy			 	",
        "authors": "Dr.Gouri M.S",
        "department": "CSE",
        "journal": "IEEE Xplore",
        "year": 2024,
        "ISBN_ISSN": "",
        "doi": "10.1109/ ICSES60034. 2023.10465357"

    },
    {
        "id": 10,
        "title": "Designing an Intelligent Model that Employs Advanced Machine Learning Techniques to Optimize Disease Prediction and Classification in Humans",
        "authors": "Dr. Jaya Shankar",
        "department": "CSE",
        "journal": "IEEE Xplore",
        "year": 2024,
        "ISBN_ISSN": "",
        "doi": "10.1109/ICTE ST60614.2024. 10576107"

    },
    {
        'id': 11,
        "title": "Real time hazard Detection in AutonomousVehicle: Deep Learning Approaches for Enhancing Road safety	",
        "authors": "Dr.Gouri M.S",
        "department": "CSE",
        "journal": "Journal of Electrical Systems",
        "year": 2024,
        "ISBN_ISSN": "",
        "doi": "10.52783 /jes.1374"

    },
    {
        'id': 12,
        "title": "Transformational Leadership as a Catalyst for Professional Development Among Teachers in Self-Financing Colleges",
        "authors": "Dr. Jaya Shankar",
        "department": "CSE",
        "journal": "Nanotechnology Perceptions",
        "year": 2024,
        "ISBN_ISSN": "ISSN: 1660-6795",
        "doi": ""

    },
    {
        'id': 13,
        "title": "Programming in C - First Edition	",
        "authors": "Dr. Jaya Shankar",
        "department": "CSE",
        "journal": "	DL Publications (Book)",
        "year": 2024,
        "ISBN_ISSN": "ISBN: 978-93- 91884-07-9",
        "doi": ""

    },
    {
        'id': 14,
        "title": "Human Resource Management	",
        "authors": "Preethi B",
        "department": "CSE",
        "journal": "AI	Book",
        "year": 2024,
        "ISBN_ISSN": "ISBN: 978-93- 6260-279-4",
        "doi": ""

    },
    {
        'id': 15,
        "title": "Introduction to Electrical and Electronics Engineering",
        "authors": "Priya A Geevarghese	",
        "department": "",
        "journal": "Owl Books",
        "year": 2024,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 16,
        "title": "Microfinance in India : A Comprehensive Review and Analysis",
        "authors": "	Roy Samuel (Co Author)",
        "department": "CSE",
        "journal": "MBA	Journal of the School of Language, Literature and Culture Studies	",
        "year": 2024,
        "ISBN_ISSN": "ISSN- 097 2- 9682",
        "doi": ""

    },
    {
        'id': 17,
        "title": "Marketing mastery at Wonderla Kochi: A Comprehensive study",
        "authors": "Roy Samuel, Akshitha Gopan & Lekha Kasmir",
        "department": "CSE",
        "journal": "MBA	Digital Transformation In Commerce, Management And Economics",
        "year": 2024,
        "ISBN_ISSN": "ISBN: 978-93-5 842-454-6	",
        "doi": ""

    },
    {
        'id': 18,
        "title": "Algorithmic Thinking with Python	",
        "authors": "Dr. Jaya Shankar",
        "department": "CSE",
        "journal": "Thakur Publications (Book)	",
        "year": 2024,
        "ISBN_ISSN": "ISBN: 978-93 -61 80-6 56-8",
        "doi": ""

    },
    {
        'id': 19,
        "title": "Materials and cell architecture of electric vehicle battery and its general parameters: A review	",
        "authors": "Dr. L.Padmasuresh",
        "department": "CSE",
        "journal": "	Materials Today: Proceedings",
        "year": 2023,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 20,
        "title": "A Review on Deep Learning-Based Face Recognition Techniques",
        "authors": "Dr. L.Padmasuresh",
        "department": "CSE",
        "journal": "Innovations in Power and Advanced Computing Technologies (i-PACT)",
        "year": 2023,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 21,
        "title": "Synthesis of TiO2 nanoparticles and the performance of dye-sensitized solar cells",
        "authors": "	Dr. L.Padmasuresh",
        "department": "CSE",
        "journal": "Materials Today: Proceedings",
        "year": 2023,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 22,
        "title": "Data Analysis Scope In Bigdata-Data Premutation",
        "authors": " Deepthy S",
        "department": "AI",
        "journal": "IJSREM",
        "year": 2023,
        "ISBN_ISSN": "ISSN: 2582- 3930",
        "doi": ""

    },
    {
        'id': 23,
        "title": "“Basic Trends in Security of Cryptography Network”",
        "authors": "Deepthy S",
        "department": "AI",
        "journal": "IJRPR",
        "year": 2023,
        "ISBN_ISSN": "ISSN :25827421	",
        "doi": ""

    },
    {
        'id': 24,
        "title": "Service Quality Matters of Private Hospitals in Prevention of Orthopedic Issues During the COVID-19 Outbreak in India",
        "authors": "Dr.Gouri M.S",
        "department": "CSE",
        "journal": "IGI GLOBAL",
        "year": 2023,
        "ISBN_ISSN": "",
        "doi": "10.4018/978 -1-6684-7412-9"

    },
    {
        'id': 25,
        "title": "The Health Application Quality: The Patent Experience and Behavioral Intention in India	",
        "authors": "Dr.Gouri M.S",
        "department": "CSE",
        "journal": "IGI GLOBAL",
        "year": 2023,
        "ISBN_ISSN": "",
        "doi": "	10.4018/978 -1-6684-7412-9"

    },
    {
        'id': 26,
        "title": "	Energy Search Optimization Multiple Nodes Algorithm for Building Monitoring System UsingHybrid Wireless Sensor Networks Protocol",
        "authors": "Dr.Gouri M.S",
        "department": "CSE",
        "journal": "AIP Publications",
        "year": 2023,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 27,
        "title": "Experimental study of heat transfer characteristics of phase change material–filled glazed windows ",
        "authors": "Abraham Sam Thomas",
        "department": "ME",
        "journal": "Materials today proceedings ",
        "year": 2023,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 28,
        "title": "Multi-Product Reverse Logistics Network Under Uncertainty In Quantity And Quality Of Returned Products: A Simulation Study 			 ",
        "authors": "Sreekumar R",
        "department": "ME",
        "journal": "AIP Conference Proceedings",
        "year": 2023,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 29,
        "title": "Development of Smart Energy Monitoring using NB_IOT and cloud	",
        "authors": "Dr.Gouri M.S",
        "department": "CSE",
        "journal": "Elsevier Measurement and ensors :Science Direct",
        "year": 2024,
        "ISBN_ISSN": "Volume29",
        "doi": ""

    },
    {
        'id': 30,
        "title": "The Health Application Quality: The Patent Experience and Behavioral Intention in India	",
        "authors": "Dr.Gouri M.S",
        "department": "CSE",
        "journal": "",
        "year": 2023,
        "ISBN_ISSN": "Chapter 13",
        "doi": "10.4018/978- 1-6684-7412-9"

    },

    {
        'id': 31,
        "title": "Service Quality Matters of Private Hospitals in Prevention of Orthopedic Issues During the COVID-19 Outbreak in India	",
        "authors": "Dr.Gouri M.S",
        "department": "CSE",
        "journal": "",
        "year": 2023,
        "ISBN_ISSN": "Chapter 16	",
        "doi": "10.4018/978- 1-6684-7412-9"

    },
    {
        'id': 32,
        "title": "Crop Recommendation System Using Fusion Model in Machine Learning",
        "authors": "	Kavitha V K	",
        "department": "CSE",
        "journal": "International Conference on Circuit Power and Computing Technologies (ICCPCT)",
        "year": 2023,
        "ISBN_ISSN": "",
        "doi": "10.1109/ICCPCT58 313.2023.10245641"

    },
    {
        'id': 33,
        "title": "Measuring Job Satisfaction and Work life Balance at Foam mattings India 			",
        "authors": "Roy Samuel, Akshitha Gopan & Lekha Kasmir",
        "department": "MBA",
        "journal": "Journal of Propulsion Technology",
        "year": 2023,
        "ISISBN_ISSNSN": "ISSN :1001 -4055",
        "doi": ""

    },
    {
        'id': 34,
        "title": "Enhancemement of die life for titanium alloy closed die forging",
        "authors": "Aravind G",
        "department": "",
        "journal": "IRJET",
        "year": "",
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 35,
        "title": "Mechanical properties of recycled aggregates concrete with sisal fiber and silica fume		",
        "authors": "Vishnu  Vijayan",
        "department": "CE",
        "journal": "Materials Today: Proceedings,Volume 65, Part2,2022,Pages18871894",
        "year": 2022,
        "ISBN_ISSN": "ISSN: 22147853",
        "doi": ""

    },
    {
        'id': 36,
        "title": "Sustainable Bituminous Pavement: A Study on Low-Density Polymer Modified Bituminous Binder.		",
        "authors": "Vishnu  Vijayan",
        "department": "CE",
        "journal": "Gupta, A.K., Shukla, S.K., Azamathulla, H. (eds) Advances in Construction Materials and Sustainable Environment. Lecture Notes in Civil Engineering, vol 196. Springer",
        "year": 2022,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 37,
        "title": "Teaching Effectiveness With Online Education During Pandemic In Higher Education	",
        "authors": "Dr. Jaya Shankar",
        "department": "CSE",
        "journal": "Shodhasamhita : Journal of Fundamental & Comparative Research",
        "year": 2022,
        "ISBN_ISSN": "ISSN : 2277-7067",
        "doi": ""

    },
    {
        'id': 38,
        "title": "Impact Of Digital Media Technology On Teachers Performance",
        "authors": "Dr. Jaya Shankar",
        "department": "CSE",
        "journal": "Education and Society",
        "year": 2022,
        "ISBN_ISSN": "ISSN: 2278-6864",
        "doi": ""

    },
    {
        'id': 39,
        "title": "Impact Of Psychological Capital On Job Satisfaction: A Study On Selected Professional Colleges Of South Kerala	",
        "authors": "Dr. Jaya Shankar",
        "department": "CSE",
        "journal": "Business, Management and Economics Engineering",
        "year": 2022,
        "ISBN_ISSN": "ISSN: 2669-2481",
        "doi": ""

    },
    {
        'id': 40,
        "title": "Operations Research	",
        "authors": "Dr. Jaya Shankar",
        "department": "CSE",
        "journal": "DL Publications (Book)",
        "year": 2022,
        "ISBN_ISSN": "ISBN: 978-81-948266-8-2",
        "doi": ""

    },

    {
        'id': 41,
        "title": "Outlook of Workplace Ostracism and Psychological Capital	",
        "authors": "Dr. Jaya Shankar",
        "department": "CSE",
        "journal": "AkiNik Publications - Research Trends in Multidisciplinary Research (Chapter 9)	",
        "year": 2022,
        "ISBN_ISSN": "ISBN: 978-93 -5570-14 3-5",
        "doi": ""

    },
    {
        'id': 42,
        "title": "Impact of Emotional Intelligence on Employee Performance of Teachers in Higher education During COVID 19 Pandemic",
        "authors": "	Dr. Jaya Shankar",
        "department": "CSE",
        "journal": "Impact of COVID 19 on Global Business Environment (Conference-Chapter 6)",
        "year": 2022,
        "ISBN_ISSN": "ISBN: 978-81 -9547 13-2-4",
        "doi": ""

    },
    {
        'id': 43,
        "title": "Impact of Big Data in Industry 4.0: A Theoretical Framework	",
        "authors": "Dr. Jaya Shankar",
        "department": "CSE",
        "journal": "Journal of management and Innovative Information Technology (Conference-Chapter 2 )	",
        "year": 2022,
        "ISBN_ISSN": "ISSN: 2395-4981",
        "doi": ""

    },
    {
        'id': 44,
        "title": "Gastric cancer detection using ISLIC and SRM model				",
        "authors": "Dr. Zina Ravindran",
        "department": "AI",
        "journal": "Journal of Oxidation Communication",
        "year": 2021,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 45,
        "title": "Legal System for Managers		",
        "authors": "	Roy Samuel (Co Author)	",
        "department": "MBA",
        "journal": "APJ Abdul Kalam KTU for semester 1 of MBA, Thakur Publications",
        "year": 2020 ,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 46,
        "title": "Experimental validation and comparative study of TIG with A-TIG welding on marine grade aluminium alloy.			",
        "authors": "Harikrishnan R",
        "department": "ME",
        "journal": "Icon Conference, CUSAT",
        "year": '',
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 47,
        "title": "A Secure QR code from multilayer Encryption System",
        "authors": "Deepthy S",
        "department": "AI",
        "journal": "IRJET",
        "year": 2020,
        "ISBN_ISSN": "ISSN:2395 0072",
        "doi": ""

    },
    {
        'id': 48,
        "title": "Ambiguity With Building Data Science Profession Team Roles and The Need for a Framework			",
        "authors": "Deepthy S",
        "department": "AI",
        "journal": "IJSRD",
        "year": 2020,
        "ISBN_ISSN": "ISSN: 23210613",
        "doi": ""

    },
    {
        'id': 49,
        "title": "Entrepreneurship and Economic Growth	",
        "authors": "Dr. Jaya Shankar",
        "department": "CSE",
        "journal": "	KICMA Reach Journal of Management (Conference-Chapter 14)",
        "year": 2020,
        "ISBN_ISSN": "ISSN: 2395-0293",
        "doi": ""

    },
    {
        'id': 50,
        "title": "Data Structures and Algorithms	",
        "authors": "Dr. Jaya Shankar",
        "department": "CSE",
        "journal": "	DL Publications (Book)	",
        "year": 2020,
        "ISBN_ISSN": "ISBN: 978- 81-942 628-5-5",
        "doi": ""

    },

    {
        'id': 51,
        "title": "A Study on Bearing Capacity of Cement Modified and Reinforced Marginal Soil		",
        "authors": "Vishnu  Vijayan",
        "department": "CE",
        "journal": "Journal of Civil Engineering and Architecture, Vol. 6, Issue. 5, June -2020",
        "year": 2020,
        "ISBN_ISSN": "SSRN: https://ssrn.com /abstract= 3650489",
        "doi": ""

    },
    {
        'id': 52,
        "title": "A Study on the Analysis and Modeling of Multipurpose Concert Center by the Integration of Building Information Modeling (BIM) 			",
        "authors": "Vishnu  Vijayan",
        "department": "CE",
        "journal": "Mukt Shabd Journal,Forth coming	",
        "year": 2020,
        "ISBN_ISSN": "SSRN: https://ssrn.com/ abstract=3631666",
        "doi": ""

    },
    {
        'id': 53,
        "title": "Recycling of Concrete From Demolished Construction Waste		",
        "authors": "Vishnu  Vijayan	",
        "department": "CE",
        "journal": "Mukt Shabd Journal,Forth coming	",
        "year": 2020,
        "ISBN_ISSN": "SSRN: https://ssrn.com/ abstract=3629215",
        "doi": ""

    },
    {
        'id': 54,
        "title": "Automatic Segmentation of colon using multilevel morphology and thresholding		",
        "authors": "Dr. Zina Ravindran",
        "department": "AI",
        "journal": "Springer",
        "year": 2020,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 55,
        "title": "Emprical study on gastric cancer diagnosis using gastroenterology images		",
        "authors": "Dr. Zina Ravindran	",
        "department": "AI",
        "journal": "Journal of Critical Review",
        "year": 2021,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 56,
        "title": "A Novel Approach on Hacking Interrupter For IoT			",
        "authors": "Dr. Zina Ravindran",
        "department": "AI",
        "journal": "IJEAT",
        "year": 2020,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 57,
        "title": "A Study on Sustainable and Cost Effective Building Construction in Housing Sector 			",
        "authors": "Vishnu  Vijayan	",
        "department": "CE",
        "journal": "International Journal of Emerging Technologies and Innovative Research",
        "year": 2020,
        "ISBN_ISSN": "SSRN: https://ssrn.com/ abstract=3591 410",
        "doi": ""

    },
    {
        'id': 58,
        "title": "Obtaining Data Security Using Cloud Computing and Cryptographic Algorithms",
        "authors": "Deepthy S",
        "department": "AI",
        "journal": "IJSRD",
        "year": 2019,
        "ISBN_ISSN": "ISSN:2321 0613",
        "doi": ""

    },
    {
        'id': 59,
        "title": "Cloud Computing Diverse Advances in Mobile Cloud Computing.",
        "authors": "Deepthy S",
        "department": "AI",
        "journal": "IJSRD",
        "year": 2019,
        "ISBN_ISSN": "ISSN: 23210613",
        "doi": ""

    },
    {
        'id': 60,
        "title": "Visual feature segmentation image of gastric cancer in chromoendoscopic images using ISLIC and SRM		",
        "authors": "Dr. Zina Ravindran	",
        "department": "AI",
        "journal": "Journal of Advanced Research in Dynamical and Control Systems",
        "year": 2019,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 61,
        "title": "Basics of Electrical and Electronics Engineering	 	",
        "authors": "Priya A Geevarghese	",
        "department": "",
        "journal": "Owl Book",
        "year": 2019,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 62,
        "title": "A Comparative Study on Sustainable Building Construction With Conventional Residential Building 			",
        "authors": "Vishnu  Vijayan	",
        "department": "CE",
        "journal": "International journal of current engineeringandscientificresearch(ijcesr)",
        "year": 2018,
        "ISBN_ISSN": "SSRN: https://ssrn.com /abstract=3 591429",
        "doi": ""
    },
    {
        'id': 63,
        "title": "An Experimental Study on Chitosan for Water Treatment 		",
        "authors": "Vishnu  Vijayan",
        "department": "CE",
        "journal": "International Journal of Current Advanced Research ",
        "year": 2018,
        "ISBN_ISSN": "SSRN: https://ssrn.com/ abstract=3591 432",
        "doi": ""

    },
    {
        'id': 64,
        "title": "An Experimental Study on Chitosan for Water Treatment 	",
        "authors": "Vishnu  Vijayan	",
        "department": "CE",
        "journal": "International Journal of Current Advanced Research ",
        "year": 2018,
        "ISBN_ISSN": "SSRN: https://ssrn.com /abstract=359 1432",
        "doi": ""

    },
    {
        'id': 65,
        "title": "Time-Cost-Risk Optimization in Construction Work by using Ant Colony Algorithm 				",
        "authors": "Vishnu  Vijayan",
        "department": "CE",
        "journal": "International Research Journal of Engineering and Technology, Volume: 05 Issue: 04 | Apr-2018 ",
        "year": 2018,
        "ISBN_ISSN": "SSRN: https://ssrn.com/ abstract=3496 217",
        "doi": ""

    },
    {
        'id': 66,
        "title": " A Study About the Status of Implementation on Safety Standards and Legal Requirements Pertaining to Construction Safety 		",
        "authors": "Vishnu  Vijayan",
        "department": "CE",
        "journal": "Journal of Emerging Technologies and Innovative Research",
        "year": 2018,
        "ISBN_ISSN": "SSRN: https://ssrn.com/ abstract=349 6217",
        "doi": ""

    },
    {
        'id': 67,
        "title": "A Study on Strengthening of Bubble Deck Slab With Elliptical Balls by Using GFRP Sheets 		",
        "authors": "Vishnu  Vijayan",
        "department": "CE",
        "journal": "International Journal for Scientific Researchand Development",
        "year": 2018,
        "ISBN_ISSN": "SSRN: https://ssrn.com/ abstract=3591289",
        "doi": " http://dx.doi.org/ 10.2139/ssrn.35 91289"

    },
    {
        'id': 68,
        "title": "A Study on Flyover Construction with Eco Technical Road System ",
        "authors": "Vishnu  Vijayan",
        "department": "CE",
        "journal": "International Journal of Emerging Technologies and Innovative Research",
        "year": 2018,
        "ISBN_ISSN": "SSRN: https://ssrn.com /abstract=359 1306",
        "doi": ""

    },
    {
        'id': 69,
        "title": " Mechanical Strength of Concrete using Bottom Ash as Fine Aggregate 			",
        "authors": "Vishnu  Vijayan	",
        "department": "CE",
        "journal": "International Journal of Current Engineering And Scientific Research Volume 5-issue-4-2018",
        "year": 2018,
        "ISBN_ISSN": "SSRN: https://ssrn.com/ abstract= 3570084",
        "doi": ""

    },
    {
        'id': 70,
        "title": "Marketing Management II		",
        "authors": "Roy Samuel (Co Author)	",
        "department": "MBA",
        "journal": "APJ Abdul kalam KTU for trimester 3 of MBA, Thakur Publications	",
        "year": 2017,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 71,
        "title": "Business Environment		",
        "authors": "Roy Samuel (Co Author)	",
        "department": "MBA",
        "journal": "	APJ Abdul Kalam KTU for trimester 2 of MBA, Thakur Publications	",
        "year": 2017,
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 72,
        "title": "Introduction to Civil Engineering		",
        "authors": "Vishnu  Vijayan ",
        "department": "CE",
        "journal": "	Air Walk Publication Chennai",
        "year": "",
        "ISBN_ISSN": "ISBN NO: 978-93 -84893- 91-0",
        "doi": ""

    },
    {
        'id': 73,
        "title": "Basics of Civil Engineering		",
        "authors": "Vishnu  Vijayan",
        "department": "CE",
        "journal": "Pentagon Educational services, Kollam	",
        "year": "",
        "ISBN_ISSN": "ISBN NO: 978 -81-941 30-34-5	",
        "doi": ""

    },
    {
        'id': 74,
        "title": "Construction Management	",
        "authors": "Vishnu  Vijayan",
        "department": "CE",
        "journal": "Green Land Publication, Trivandrum, Kerala.",
        "year": "",
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 75,
        "title": "Introduction to mechanical engineering and civil engineering	",
        "authors": "Vishnu  Vijayan",
        "department": "CE",
        "journal": "OWL Books Publications, Trivandrum, Kerala",
        "year": "",
        "ISBN_ISSN": "",
        "doi": ""

    },
    {
        'id': 76,
        "title": "Methods of Breast Cancer Detection and Classification",
        "authors": "	Preethi B	",
        "department": "AI",
        "journal": "IJERT",
        "year": 2013,
        "ISBN_ISSN": "",
        "doi": ""

    },



];

const journalDataOlder = [

    {
        "id": 1,
        "title": "Harmonics control of three phase voltage source inverter with random carriers and modified reference",
        "authors": "Dr. L PadmaSuresh",
        "department": "CSE",
        "journal": "The International Journal of Electrical Engineering & Education",
        "year": 2021,
        "ISBN_ISSN": "N/A",
        "doi": "https://doi.org/10.1177/0020720921996599"
    },
    {
        "id": 2,
        "title": "Computer-Aided Detection of Human Lung Nodules on Computer Tomography Images via Novel Optimized Techniques",
        "authors": "Dr. L PadmaSuresh",
        "department": "CSE",
        "journal": "Current Medical Imaging",
        "year": 2021,
        "ISBN_ISSN": "N/A",
        "doi": "http://dx.doi.org/10.2174/1573405617666211126151713"
    },
    {
        "id": 3,
        "title": "Developing novel video coding model using modified dual-tree wavelet-based multi-resolution technique",
        "authors": "Dr. L PadmaSuresh",
        "department": "CSE",
        "journal": "imedia Systems",
        "year": 2021,
        "ISBN_ISSN": "N/A",
        "doi": "10.1007/s00530-021-00863-w"
    },
    {
        "id": 4,
        "title": "A Novel Approach to Develop Dynamic Portable Instructional Operating System for Minimal Utilization",
        "authors": "Dr. L PadmaSuresh",
        "department": "CSE",
        "journal": "International Arab Journal of Information Technology",
        "year": 2015,
        "ISBN_ISSN": "Vol 12,no 6A ,pp 2423-2431.( SCI Indexed, Impact Factor 0.578)",
        "doi": "https://iajit.org/portal/index.php/archive/volume-12-2015/december-2015-no-6a/item/1324-a-novel-approach-to-develop-dynamic-portable-instructional-operating-system-for-minimal-utilization"
    },
    {
        "id": 5,
        "title": "Modified Image Segmentation Method based on Region Growing and Region Merging",
        "authors": "Dr. L PadmaSuresh",
        "department": "CSE",
        "journal": "International Arab Journal of Information Technology",
        "year": 2016,
        "ISBN_ISSN": "no 6A ,pp 2423-2431.( SCI Indexed, Impact Factor 0.578)",
        "doi": "https://ccis2k.org/iajit/PDF/%20Vol%2013,%20No.%206A%20(Special%20Issue)/9478.pdf"
    },

    {
        "id": 6,
        "title": "Exploration of multi-purpose electric vehicle for agriculture using IoT.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Tobacco Regulatory Journal",
        "year": 2020,
        "ISBN_ISSN": "ISSN333-9748, Volume 7(5-1), Number 2, Pages 3844-3852",
        "doi": "https://tobreg.org/index.php/journal/article/view/367"
    },
    {
        "id": 7,
        "title": "Critical analysis of random frequency inverted sine carrier PWM fortifcation for half-controlled bipolar three-phase inverters",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Journal of Power Electronics",
        "year": 2020,
        "ISBN_ISSN": "SSN 1598-2092, Volume 20, Number 2",
        "doi": "10.1007/s43236-020-00034-6"
    },
    {
        "id": 8,
        "title": "Survey Paper On Different Types of Prediction Algorithm For Air Quality Index And Comparative Study On Types of Algorithm Used",
        "authors": "Jayakrishnan R, Sam G Benjamin, Diana George, Manolekshmi",
        "department": "CSE",
        "journal": "International Journal of Creative Research Thoughts(IJCRT)",
        "year": 2021,
        "ISBN_ISSN": "2320-2882",
        "doi": "https://ijcrt.org/papers/IJCRT2106197.pdf"
    },
    {
        "id": 9,
        "title": "Survey Paper On Stock Prediction Using Machine Learning Algorithms",
        "authors": "DeepaRajan S, Sam G Benjamin, Lekshmi S",
        "department": "CSE",
        "journal": "International Journal of Creative Research Thoughts(IJCRT)",
        "year": 2021,
        "ISBN_ISSN": "2320-2882",
        "doi": "https://www.researchgate.net/publication/341482418_A_Survey_on_Stock_Market_Prediction_Using_Machine_Learning_Techniques"
    },
    {
        "id": 10,
        "title": "Survey paper on book recommendation system and comparative study on types of algorithms used",
        "authors": "Kavitha V K, Sam G Benjamin, Anis Mansurma K S, Juby Mary Abraham",
        "department": "CSE",
        "journal": "International Journal of Creative Research Thoughts (IJCRT)",
        "year": 2021,
        "ISBN_ISSN": "2320-2882",
        "doi": "https://ijcrt.org/papers/IJCRT2106360.pdf"
    },
    {
        "id": 11,
        "title": "Paper On Different Types of Prediction Algorithm For Heart Disease Prediction And Comparative Study On Types of Algorithms used",
        "authors": "Preetha S.L, Dr. Radhakrishnan. B, Sam G Benjamin, Anju Elsa Koshy",
        "department": "CSE",
        "journal": "International Journal of Survey Creative Research Thoughts(IJCRT)",
        "year": 2021,
        "ISBN_ISSN": "2320-2882",
        "doi": "https://ijcrt.org/papers/IJCRT2106315.pdf"
    },
    {
        "id": 12,
        "title": "A survey paper on crop prediction using machine learning",
        "authors": "Raji P G, Sam G Benjamin, Aryamol A U",
        "department": "CSE",
        "journal": "International Journal for Creative Thoughts(IJCRT)",
        "year": 2021,
        "ISBN_ISSN": "2320-2882",
        "doi": "DOI:10.22214/ijraset.2019.4542"
    },
    {
        "id": 13,
        "title": "Survey Paper On Different Types of Prediction Algorithm For Air Quality Index And Comparative Study On Types of Algorithm Used",
        "authors": "Manolekshmi. L, Jayakrishnan R, Sam G Benjamin, Diana George",
        "department": "CSE",
        "journal": "International Journal of Creative Research Thoughts(IJCRT)",
        "year": 2021,
        "ISBN_ISSN": "2320-2882",
        "doi": "https://ijcrt.org/papers/IJCRT2106197.pdf"
    },
    {
        "id": 14,
        "title": "Survey Paper on Different types of Techniques used for credit card Fraud Detection",
        "authors": "Stephie Sara Philipose, Dr. Radhakrishnan. B, Nissy sara Thomas, Sam G Benjamin",
        "department": "CSE",
        "journal": "International Journal of Creative Research Thoughts(IJCRT)",
        "year": 2021,
        "ISBN_ISSN": "2320-2882",
        "doi": "https://www.researchgate.net/publication/355410841_A_Survey_Paper_On_Credit_Card_Fraud_Detection_Techniques"
    },
    {
        "id": 15,
        "title": "Survey paper on book recommendation system and comparative study on types of algorithms used",
        "authors": "Juby Mary Abraham, Kavitha V K, Sam G Benjamin, Anis Mansurma K S",
        "department": "CSE",
        "journal": "International Journal of Creative Research Thoughts (IJCRT)",
        "year": 2021,
        "ISBN_ISSN": "2320-2882",
        "doi": "https://ijcrt.org/papers/IJCRT2106360.pdf"
    },

    {
        "id": 16,
        "title": "Survey Paper On Different Types of Prediction Algorithm For Heart Disease Prediction And Comparative Study On Types of Algorithms used",
        "authors": "Anju Elsa Koshy, Dr. Radhakrishnan. B, Sam G Benjamin",
        "department": "CSE",
        "journal": "International Journal of Creative Research Thoughts (IJCRT)",
        "year": 2021,
        "ISBN_ISSN": "2320-2882",
        "doi": "https://ijcrt.org/papers/IJCRT2106315.pdf"
    },
    {
        "id": 17,
        "title": "Sustainable Biuminous Pavement: A Study on Low Density Polymer Modified Bituminous Binder",
        "authors": "Vishnu Vijayan, Divya Shaji",
        "department": "CE",
        "journal": "Lecture Notes in Civil Engineering (Springer)",
        "year": 2021,
        "ISBN_ISSN": "9789811665578",
        "doi": "10.1007/978-981-16-6557-8_35"
    },
    {
        "id": 18,
        "title": "Survey Paper on Different types of Techniques used for credit card Fraud Detection",
        "authors": "Dr. Radhakrishnan. B, Stephie Sara Philipose, Nissy Sara Thomas, Sam G Benjamin",
        "department": "CSE",
        "journal": "International Journal of Creative Research Thoughts (IJCRT)",
        "year": 2021,
        "ISBN_ISSN": "2320-2882",
        "doi": "https://www.researchgate.net/publication/355410841_A_Survey_Paper_On_Credit_Card_Fraud_Detection_Techniques"
    },
    {
        "id": 19,
        "title": "Speech Emotion Recognition Using Machine Learning",
        "authors": "Dr. Shineraj, Dr. Radhakrishnan. B, Parvathy A Kumar",
        "department": "CSE",
        "journal": "International Journal of Creative Research Thoughts (IJCRT)",
        "year": 2021,
        "ISBN_ISSN": "2320-2882",
        "doi": "https://www.analyticsinsight.net/speech-emotion-recognition-ser-through-machine-learning/"
    },
    {
        "id": 20,
        "title": "A Deep Transfer Learning framework for Multi Class Brain Tumor Classification using MRI",
        "authors": "Dr. L. Padma Suresh, Divya S, Dr. Ansamma John",
        "department": "CSE",
        "journal": "2nd International Conference on Advances in Computing, Communication Control and Networking (ICACCCN)",
        "year": 2020,
        "ISBN_ISSN": "978-1-7281-8338-1",
        "doi": "10.1109/ICACCCN51052.2020.9362908"
    },
    {
        "id": 21,
        "title": "Application of Artificial Intelligence in Prominent Ten Industries in Four Parts of the World: Case Study",
        "authors": "Ann Mary Varghese, Preetha S. L",
        "department": "CSE",
        "journal": "International Journal of Computer Science and Network (IJCSN)",
        "year": 2020,
        "ISBN_ISSN": "2277-5420",
        "doi": "http://ijcsn.org/IJCSN-2020/9-1/Application-of-Artificial-Intelligence-in-Prominent-Ten-Industries-in-Four-Parts-of-the-World-Case-Study.pdf"
    },
    {
        "id": 22,
        "title": "Design and Analysis of Air Flow Depression for Air-Conditioning in small Passenger",
        "authors": "N/A",
        "department": "N/A",
        "journal": "N/A",
        "year": "N/A",
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 23,
        "title": "Enhancement of material removal rate in EDM process using silicon carbide based strenx 900 steel",
        "authors": "K Vinoth Babu",
        "department": "ME",
        "journal": "Research Paper",
        "year": 2020,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 24,
        "title": "Processing of functionally graded aluminum composite brake disc and machining parameters optimization",
        "authors": "K Vinoth Babu",
        "department": "ME",
        "journal": "Research Paper",
        "year": 2020,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 25,
        "title": "Ultrasonic machining and fretting wear of synthesized duplex brass metal matrix",
        "authors": "K Vinoth Babu",
        "department": "ME",
        "journal": "Research Paper",
        "year": 2020,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 26,
        "title": "Enhancement of welding strength on Eglin steel using MIG welding process",
        "authors": "K Vinoth Babu",
        "department": "ME",
        "journal": "Research Paper",
        "year": 2020,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 27,
        "title": "An Improved Image Inpainting Technique Using Fuzzy Hard C Means Algorithm",
        "authors": "Kim J. Seelan",
        "department": "ME",
        "journal": "Lecture Notes in Electrical Engineering, Vol. 656, Chapter 21, Advances in Communication Systems and Networks, Springer Singapore",
        "year": 2020,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 28,
        "title": "A Quantitative Determination of Different Optical Mechanisma in Long Haul Telecommunications in Solid State Technology",
        "authors": "Princy Sera Rajan",
        "department": "ECE",
        "journal": "Solid State Technology",
        "year": 2020,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 29,
        "title": "Influence of priority violations on entry capacity at roundabouts",
        "authors": "Zacharia A. B., Madhavan H., and Anjaneyulu",
        "department": "CE",
        "journal": "Journal of Transportation Engineering, Part A: Systems, ASCE",
        "year": 2020,
        "ISBN_ISSN": "2473-2907",
        "doi": "https://doi.org/10.1061/JTEPBS.0000462"
    },
    {
        "id": 30,
        "title": "Recycling of Concrete From Demolished Construction Waste",
        "authors": "Vishnu Vijayan, R Nair, Megha S, Anjitha",
        "department": "CE",
        "journal": "Mukt Shabd Journal, Forthcoming",
        "year": 2020,
        "ISBN_ISSN": "2347-3150",
        "doi": "https://ssrn.com/abstract=3591429"
    },
    {
        "id": 31,
        "title": "A Study on the Analysis and Modeling of Multipurpose Concert Center by the Integration of Building Information Modeling (BIM)",
        "authors": "Vijayan Vishnu, S. Vahab Amina, Johnson Jyothi, Mathew Elizabeth",
        "department": "CE",
        "journal": "Mukt Shabd Journal, Forthcoming",
        "year": 2020,
        "ISBN_ISSN": "2347-3150",
        "doi": "https://ssrn.com/abstract=3631666"
    },
    {
        "id": 32,
        "title": "INTRODUCTION TO CIVIL ENGINEERNG",
        "authors": "Vishnu Vijayan & Dr. Blessen Zachariah",
        "department": "CE",
        "journal": "AIR WALK PUBLICATION-CHENNAI",
        "year": 2020,
        "ISBN_ISSN": "978-93-84893-91-0",
        "doi": "N/A"
    },
    {
        "id": 33,
        "title": "Critical analysis of random frequency inverted sine carrier PWM fortification for half‑controlled bipolar three‑phase inverters.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Journal of Power Electronics",
        "year": 2019,
        "ISBN_ISSN": "Vol. 20, No. 2, pp. 479-491, Mar. 2020 (SCI Indexed)",
        "doi": "https://www.researchgate.net/publication/348649893_Critical_analysis_of_random_frequency_inverted_sine_carrier_PWM_fortification_for_half-controlled_bipolar_three-phase_inverters"
    },
    {
        "id": 34,
        "title": "New Analysis of Video Encoding/Decoding Using EWT and Combination of H. 264/AVC and USPIHT.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Journal of Advanced Research in Dynamical & Control Systems",
        "year": 2019,
        "ISBN_ISSN": "Vol. 11, No. 8, 2019",
        "doi": "https://www.jardcs.org/abstract.php?id=2449"
    },
    {
        "id": 35,
        "title": "Video Coding of Various Decomposition with Encoding Techniques.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Recent Technology and Engineering",
        "year": 2019,
        "ISBN_ISSN": "ISSN: 2277-3878, Volume-8 Issue-2S6, July 2019 (SCOPUS)",
        "doi": "10.35940/ijrte.B1106.0782S619"
    },
    {
        "id": 36,
        "title": "A Relative Method of Video Coding using Different Wavelets with SPIHT.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Recent Technology and Engineering (IJRTE)",
        "year": 2019,
        "ISBN_ISSN": "ISSN: 2277-3878, Volume-8 Issue-2S10, September 2019",
        "doi": "10.35940/ijrte.B1095.0982S1019"
    },
    {
        "id": 37,
        "title": "An Effective Automatic Detection of Lung Tumor Based on Novel Optimized Chan-Vese Algorithm.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Recent Technology and Engineering",
        "year": 2019,
        "ISBN_ISSN": "Vol 7, Issue 6S2, pp. 400 - 405",
        "doi": "https://www.sciencepubco.com/index.php/ijet/article/download/26266/13520"
    },
    {
        "id": 38,
        "title": "Time Conserving Multi-Label Classification System by Incorporating Pyramid Data Structure",
        "authors": "Dr. S. H. Krishna Veni, Y. Jeyasheela",
        "department": "CSE",
        "journal": "International Journal of Engineering and Advanced Technology (IJEAT)",
        "year": 2019,
        "ISBN_ISSN": "2249–8958",
        "doi": "10.35940/ijeat.F7627.088619"
    },
    {
        "id": 39,
        "title": "Secure Data Replication Management Scheme with Better Data Accessibility",
        "authors": "Dr. S. H. Krishna Veni, M. B. Jayalekshmi",
        "department": "CSE",
        "journal": "International Journal of Innovative Technology and Exploring Engineering (IJITEE)",
        "year": 2019,
        "ISBN_ISSN": "2278-3075",
        "doi": "10.35940/ijitee.L3517.1081219"
    },
    {
        "id": 40,
        "title": "Soft computing-based non-linear discriminate classifier for multimedia image quality enhancement",
        "authors": "Dr. S. H. Krishna Veni",
        "department": "CSE",
        "journal": "International Journal of Computers and Applications",
        "year": 2019,
        "ISBN_ISSN": "1925-7074",
        "doi": "N/A"
    },
    {
        "id": 41,
        "title": "Modified RVM based land cover classification of multispectral satellite images",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Computers and Applications",
        "year": 2019,
        "ISBN_ISSN": "N/A",
        "doi": "https://www.researchgate.net/publication/316684101"
    },
    {
        "id": 42,
        "title": "Design of PI Controller for Buck-Boost Converter using Bacteria Foraging Optimization algorithm",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Applied Engineering Research",
        "year": 2014,
        "ISBN_ISSN": "Vol 9, No. 24, pp. 8065-8069",
        "doi": "https://www.ripublication.com/Volume/ijaerv9n24spl.htm"
    },
    {
        "id": 43,
        "title": "Time-Cost-Risk Optimization in Construction Work by using Ant Colony Algorithm",
        "authors": "Jayakrishnan R, Vishnu Vijayan, Achu V, Riyana MS",
        "department": "CSE",
        "journal": "International Research Journal of Engineering and Technology (IRJET)",
        "year": 2019,
        "ISBN_ISSN": "2395-0056",
        "doi": "http://ijcsn.org/IJCSN-2019/8-3/Machine-Learning-Approach-for-Predicting-Crude-Oil-Price-Using-Fuzzy-Rule-Based-Time-Series-Method-and-Sentimental-Analysis.pdf"
    },
    {
        "id": 44,
        "title": "Machine Learning Approach for Predicting Crude Oil Price Using Fuzzy Rule Based Time Series Method and Sentimental Analysis",
        "authors": "Sam G Benjamin, Dr. Radhakrishnan. B, Dona Sara Jacob",
        "department": "CSE",
        "journal": "IJCSN International Journal of Computer Science and Network",
        "year": 2019,
        "ISBN_ISSN": "2277-5420",
        "doi": "http://ijcsn.org/IJCSN-2019/8-3/Machine-Learning-Approach-for-Predicting-Crude-Oil-Price-Using-Fuzzy-Rule-Based-Time-Series-Method-and-Sentimental-Analysis.pdf"
    },
    {
        "id": 45,
        "title": "Preventing Data Loss Even When The Security System Compromise",
        "authors": "Dr.S.H. Krishna Veni, Renu S",
        "department": "CSE",
        "journal": "Journal of Applied Engineering Science",
        "year": 2019,
        "ISBN_ISSN": "1451-4117",
        "doi": "DOI:10.5937/jaes16-15732"
    },
    {
        "id": 46,
        "title": "An Effective Method for Detecting Cheating Behavior Using K-means and Naïve Bayes Algorithm in E-Learning",
        "authors": "Anand J, Dr. S. H. Krishna Veni",
        "department": "CSE",
        "journal": "International Journal of Recent Technology and Engineering",
        "year": 2019,
        "ISBN_ISSN": "2277-3878",
        "doi": "N/A"
    },
    {
        "id": 47,
        "title": "A Novel Method for Performance Analysis of Splicing Loss in Fiber Optic Cables",
        "authors": "S. H. Krishna Veni",
        "department": "CSE",
        "journal": "International Journal of Applied Engineering Research",
        "year": 2019,
        "ISBN_ISSN": "0973-4562",
        "doi": "N/A"
    },
    {
        "id": 48,
        "title": "An Empirical Study on Cloud Computing Environment Security Issues and Solutions",
        "authors": "Dr. S. H. Krishna Veni, Jesna Shajil",
        "department": "CSE",
        "journal": "International Journal of Recent Technology and Engineering",
        "year": 2019,
        "ISBN_ISSN": "2277-3878",
        "doi": "N/A"
    },
    {
        "id": 49,
        "title": "Design of Distributed Data Aggregation Protocol Using Fuzzy for Wireless Sensor Networks",
        "authors": "Dr. S. H. Krishna Veni",
        "department": "CSE",
        "journal": "International Journal of Advanced Trends in Computer Science and Engineering",
        "year": 2019,
        "ISBN_ISSN": "2278-3091",
        "doi": "N/A"
    },
    {
        "id": 50,
        "title": "Performance Analysis of Clustering Algorithms in Different Environments",
        "authors": "Dr. S. H. Krishna Veni, Nayana S",
        "department": "CSE",
        "journal": "International Journal of Innovative Technology and Exploring Engineering",
        "year": 2019,
        "ISBN_ISSN": "2278-3075",
        "doi": "N/A"
    },
    {
        "id": 51,
        "title": "Weather Prediction using Stochastic Weight Updation with Reinforced Learning",
        "authors": "Sam G Benjamin",
        "department": "CSE",
        "journal": "IJCSN International Journal of Computer Science and Network",
        "year": 2019,
        "ISBN_ISSN": "2277-5420",
        "doi": "http://ijcsn.org/IJCSN-2019/8-3/Weather-Prediction-using-Stochastic-Weight-Updation-with-Reinforced-Learning.pdf"
    },
    {
        "id": 52,
        "title": "Machine Learning Approach for Predicting Crude Oil Price Using Fuzzy Rule Based Time Series Method and Sentimental Analysis",
        "authors": "Sam G Benjamin, Dr. Radhakrishnan. B, Dona Sara Jacob",
        "department": "CSE",
        "journal": "IJCSN International Journal of Computer Science and Network",
        "year": 2019,
        "ISBN_ISSN": "2277-5420",
        "doi": "http://ijcsn.org/IJCSN-2019/8-3/Machine-Learning-Approach-for-Predicting-Crude-Oil-Price-Using-Fuzzy-Rule-Based-Time-Series-Method-and-Sentimental-Analysis.pdf"
    },
    {
        "id": 53,
        "title": "Optimized Medical Disease Analysis Using Autoencoder and Multilayer Perceptron",
        "authors": "Juby Mary Abraham, Kavitha V K, Dr. Radhakrishnan. B",
        "department": "CSE",
        "journal": "IJCSN - International Journal of Computer Science and Network",
        "year": 2019,
        "ISBN_ISSN": "2277-5420",
        "doi": "http://ijcsn.org/articles/0803/Optimized-Medical-Disease-Analysis-Using-Autoencoder-and-Multilayer-Perceptron.html"
    },
    {
        "id": 54,
        "title": "Study on the machining of Al–SiC functionally graded metal matrix composite using die-sinking EDM",
        "authors": "K Vinoth Babu",
        "department": "ME",
        "journal": "Research Paper",
        "year": 2019,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 55,
        "title": "AWJM parametric investigation on hybrid composite produced through two step stir casting process",
        "authors": "K Vinoth Babu",
        "department": "ME",
        "journal": "Research Paper",
        "year": 2019,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 56,
        "title": "A secure SHA-MECC based privacy preserving data aggregation system with fault tolerance for smart grids",
        "authors": "Shyma S",
        "department": "EEE",
        "journal": "JOURNAL OF XI'AN UNIVERSITY OF ARCHITECTURE & TECHNOLOGY",
        "year": 2019,
        "ISBN_ISSN": "1006-7930",
        "doi": "https://www.oriprobe.com/journals/xajzkjdx.html"
    },
    {
        "id": 57,
        "title": "A secure SHA-MECC based privacy preserving data aggregation system with fault tolerance for smart grids",
        "authors": "Sujatha S",
        "department": "EEE",
        "journal": "JOURNAL OF XI'AN UNIVERSITY OF ARCHITECTURE & TECHNOLOGY",
        "year": 2019,
        "ISBN_ISSN": "1006-7930",
        "doi": "https://www.oriprobe.com/journals/xajzkjdx.html"
    },
    {
        "id": 58,
        "title": "An efficient low noise amplifier for biomedical applications based on LCSA",
        "authors": "N/A",
        "department": "N/A",
        "journal": "N/A",
        "year": "N/A",
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    }, {
        "id": 59,
        "title": "An efficient low noise amplifier for biomedical applications based on LCSA",
        "authors": "Karthika M S",
        "department": "EEE",
        "journal": "JOURNAL OF XI'AN UNIVERSITY OF ARCHITECTURE & TECHNOLOGY",
        "year": 2019,
        "ISBN_ISSN": "1006-7930",
        "doi": "https://www.oriprobe.com/journals/xajzkjdx.html"
    },
    {
        "id": 60,
        "title": "A new process control method for compensation of voltage sags based on the multifunctional dynamic voltage restorer",
        "authors": "Chinnu U S",
        "department": "EEE",
        "journal": "JOURNAL OF XI'AN UNIVERSITY OF ARCHITECTURE & TECHNOLOGY",
        "year": 2019,
        "ISBN_ISSN": "1006-7930",
        "doi": "https://www.oriprobe.com/journals/xajzkjdx.html"
    },
    {
        "id": 61,
        "title": "A new process control method for compensation of voltage sags based on the multifunctional dynamic voltage restorer",
        "authors": "Priya A Geevarghese",
        "department": "EEE",
        "journal": "JOURNAL OF XI'AN UNIVERSITY OF ARCHITECTURE & TECHNOLOGY",
        "year": 2019,
        "ISBN_ISSN": "1006-7930",
        "doi": "https://www.oriprobe.com/journals/xajzkjdx.html"
    },
    {
        "id": 62,
        "title": "An IDCNN based prediction horizon in extended state model of control technique of the converters",
        "authors": "Sonia Dathan",
        "department": "EEE",
        "journal": "JOURNAL OF XI'AN UNIVERSITY OF ARCHITECTURE & TECHNOLOGY",
        "year": 2019,
        "ISBN_ISSN": "1006-7930",
        "doi": "https://www.oriprobe.com/journals/xajzkjdx.html"
    },
    {
        "id": 63,
        "title": "An IDCNN based prediction horizon in extended state model of control technique of the converters",
        "authors": "Hyma H S",
        "department": "EEE",
        "journal": "JOURNAL OF XI'AN UNIVERSITY OF ARCHITECTURE & TECHNOLOGY",
        "year": 2019,
        "ISBN_ISSN": "1006-7930",
        "doi": "https://www.oriprobe.com/journals/xajzkjdx.html"
    },
    {
        "id": 64,
        "title": "Fault Diagnoses for Three Phase Inverter of the Power Electronic Converter using DWT and MANFIS",
        "authors": "Sujatha S",
        "department": "EEE",
        "journal": "JOURNAL OF XI'AN UNIVERSITY OF ARCHITECTURE & TECHNOLOGY",
        "year": 2019,
        "ISBN_ISSN": "1006-7930",
        "doi": "https://www.oriprobe.com/journals/xajzkjdx.html"
    },
    {
        "id": 65,
        "title": "Fault Diagnoses for Three Phase Inverter of the Power Electronic Converter using DWT and MANFIS",
        "authors": "Hyma H S",
        "department": "EEE",
        "journal": "JOURNAL OF XI'AN UNIVERSITY OF ARCHITECTURE & TECHNOLOGY",
        "year": 2019,
        "ISBN_ISSN": "1006-7930",
        "doi": "https://www.oriprobe.com/journals/xajzkjdx.html"
    },
    {
        "id": 66,
        "title": "Power System Stability Enhancement using FACTS Controllers",
        "authors": "S. Babu, C. Varghese",
        "department": "EEE",
        "journal": "International Journal of Scientific Engineering and Research (IJSER)",
        "year": 2019,
        "ISBN_ISSN": "2347-3878",
        "doi": "N/A"
    },
    {
        "id": 67,
        "title": "Design of Smart Controllers in Microgrid",
        "authors": "T. J. Biju, C. Varghese",
        "department": "EEE",
        "journal": "International Journal of Scientific Engineering and Research (IJSER)",
        "year": 2019,
        "ISBN_ISSN": "2347-3878",
        "doi": "N/A"
    },
    {
        "id": 68,
        "title": "Power Quality Improvement Using Distribution Static Synchronous Compensator",
        "authors": "Anisha Francis, C. Varghese",
        "department": "EEE",
        "journal": "International Journal of Scientific Engineering and Research (IJSER)",
        "year": 2019,
        "ISBN_ISSN": "2347-3878",
        "doi": "N/A"
    },
    {
        "id": 69,
        "title": "Design of High Efficiency Class E Resonant Inverter for Induction Heating",
        "authors": "Rashmi Krishna, C. Varghese",
        "department": "EEE",
        "journal": "International Journal of Scientific Engineering and Research (IJSER)",
        "year": 2019,
        "ISBN_ISSN": "2347-3878",
        "doi": "N/A"
    },
    {
        "id": 70,
        "title": "Land Cover Classification of multispectral satellite images using SVM Classifier",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Computational Engineering Research (IJCER)",
        "year": 2014,
        "ISBN_ISSN": "2277-3878",
        "doi": "10.17485/ijst/2015/v8i24/85355"
    },
    {
        "id": 71,
        "title": "A prediction horizon in control technique of the DC-DC boost converter based on DLMNN",
        "authors": "Sonia Dathan",
        "department": "EEE",
        "journal": "JOURNAL OF XI'AN UNIVERSITY OF ARCHITECTURE & TECHNOLOGY",
        "year": 2019,
        "ISBN_ISSN": "1006-7930",
        "doi": "https://www.oriprobe.com/journals/xajzkjdx.html"
    },
    {
        "id": 72,
        "title": "Grid to vehicle battery used in electric vehicle",
        "authors": "Hyma H S",
        "department": "EEE",
        "journal": "International Journal of Management Technology and Engineering",
        "year": 2019,
        "ISBN_ISSN": "2249-7455",
        "doi": "16.10089/IJMTE"
    },
    {
        "id": 73,
        "title": "Geometric factors influencing entry capacity of roundabouts under heterogeneous traffic conditions",
        "authors": "Zacharia, A. B., Madhavan, H",
        "department": "CE",
        "journal": "Archives of Transport, 49(1), 87-101",
        "year": 2019,
        "ISBN_ISSN": "0866-9546",
        "doi": "10.5604/01.3001.0013.2778"
    },
    {
        "id": 74,
        "title": "Basics of Civil Engineering - BCE",
        "authors": "Vishnu Vijayan & Aswathy Mohan",
        "department": "CE",
        "journal": "Basics of Civil Engineering - BCE",
        "year": 2019,
        "ISBN_ISSN": "9788194130345",
        "doi": "N/A"
    },
    {
        "id": 75,
        "title": "Privacy Preserving in Audit Free Cloud Storage by Deniable Encryption",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Computer Communication and Information Science Series Springer 837, pp. 343–351",
        "year": 2018,
        "ISBN_ISSN": "Print ISBN 978-981-13-1935-8, Online ISBN 978-981-13-19361-5",
        "doi": "https://doi.org/10.1007/978-981-13-1936-5_37"
    },
    {
        "id": 76,
        "title": "Secure Data Sharing in Multiple Cloud Servers Using Forward and Backward Secrecy",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Computer Communication and Information Science Series Springer 837, pp. 335–342",
        "year": 2018,
        "ISBN_ISSN": "Print ISBN 978-981-13-1935-8, Online ISBN 978-981-13-19361-5",
        "doi": "https://doi.org/10.1007/978-981-13-1936-5_36"
    },
    {
        "id": 77,
        "title": "Investigation on Four Quadrant Operation of BLDC MOTOR Using Spartan-6 FPGA",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Computer Communication and Information Science Series Springer 837, pp. 752–763",
        "year": 2018,
        "ISBN_ISSN": "Print ISBN 978-981-13-1935-8, Online ISBN 978-981-13-19361-5",
        "doi": "https://doi.org/10.1007/978-981-13-1936-5_77"
    },
    {
        "id": 78,
        "title": "FPGA Performance Optimization Plan for High Power Conversion",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "N/A",
        "year": "2018",
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 79,
        "title": "Soft Computing and Face Recognition: A Survey",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Computer Communication and Information Science Series, Springer 837, pp. 491–502",
        "year": 2018,
        "ISBN_ISSN": "Print ISBN 978-981-13-1935-8, Online ISBN 978-981-13-19361-5",
        "doi": "https://doi.org/10.1007/978-981-13-1936-5_8"
    },
    {
        "id": 80,
        "title": "Privacy Preserving and Auto Regeneration of data in cloud servers using seed block algorithm",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Computer Communication and Information Science Series, Springer 837, pp. 315–325",
        "year": 2018,
        "ISBN_ISSN": "Print ISBN 978-981-13-1935-8, Online ISBN 978-981-13-19361-5",
        "doi": "https://doi.org/10.1007/978-981-13-1936-5_34"
    },
    {
        "id": 81,
        "title": "Secure Data Deduplication and Efficient Storage Utilization in Cloud Servers using Encryption, Compression and Integrity Auditing",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Computer Communication and Information Science Series, Springer 837, pp. 326–334",
        "year": 2018,
        "ISBN_ISSN": "Print ISBN 978-981-13-1935-8, Online ISBN 978-981-13-19361-5",
        "doi": "https://doi.org/10.1007/978-981-13-1936-5_37"
    },
    {
        "id": 82,
        "title": "A Survey on Predicting Heart Disease using Data Mining Techniques",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Emerging Devices and Smart Systems",
        "year": 2018,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICEDSS.2018.8544"
    },
    {
        "id": 83,
        "title": "Lung Lesion Enhancement Using Adaptive Median Filter with Curvelet Transform",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Engineering & Technology, Vol 7 (Issue 2.33) pp. 1323-1328",
        "year": 2018,
        "ISBN_ISSN": "N/A",
        "doi": "10.14419/ijet.v7i2.33.18130"
    },
    {
        "id": 84,
        "title": "Face Recognition on Surgically Altered Faces using Principal Component Analysis",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits Power and Computing Technologies, ICCPCT 2017 (Scopus Indexed)",
        "year": 2018,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2017.8074324"
    },
    {
        "id": 85,
        "title": "A Graphical Password (Gp) Authentication For Analysing Legitimate User In Online Social Network (Sn) And Secure Social Image Repository With Metadata",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits Power and Computing Technologies, ICCPCT 2017 (Scopus Indexed)",
        "year": 2018,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2017.8074325"
    },
    {
        "id": 86,
        "title": "Tumor Region Extraction Using Edge Detection Method in Brain MRI Images",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits Power and Computing Technologies, ICCPCT 2017 (Scopus Indexed)",
        "year": 2018,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2017.8074326"
    },
    {
        "id": 87,
        "title": "Secure Data Deduplication and Efficient Storage Utilization in Cloud Servers Using Encryption, Compression and Integrity Auditing",
        "authors": "Dr. Radhakrishnan. B, Arya S. Nair, R. P. Jayakrishnan, Dr. L. Padma Suresh",
        "department": "CSE",
        "journal": "Springer Nature Singapore",
        "year": 2018,
        "ISBN_ISSN": "N/A",
        "doi": "10.1007/978-981-13-1936-5_35"
    },
    {
        "id": 88,
        "title": "A Study on Strengthening of Bubble Deck Slab With Elliptical Balls by Using GFRP Sheets",
        "authors": "Jasna Jamal and Vishnu Vijayan",
        "department": "CE",
        "journal": "International Journal for Scientific Research and Development",
        "year": 2018,
        "ISBN_ISSN": "2321-0613",
        "doi": "http://dx.doi.org/10.2139/ssrn.3591289"
    },
    {
        "id": 89,
        "title": "Time-Cost-Risk Optimization in Construction Work by using Ant Colony Algorithm",
        "authors": "Vishnu Vijayan, Achu V, Riyana MS",
        "department": "CE",
        "journal": "International Research Journal of Engineering and Technology",
        "year": 2018,
        "ISBN_ISSN": "2395-0056",
        "doi": "https://www.irjet.net/archives/V5/i4/IRJET-V5I4512.pdf"
    },
    {
        "id": 90,
        "title": "A study on flyover construction with Eco technical road system",
        "authors": "Vishnu Vijayan et al",
        "department": "CE",
        "journal": "Journal of Emerging Technologies and Innovative Research",
        "year": 2018,
        "ISBN_ISSN": "2349-5162",
        "doi": "https://ssrn.com/abstract=3591306"
    },
    {
        "id": 91,
        "title": "A study about the Status of Implementation on Safety Standards and Legal Requirements Pertaining to Construction Safety",
        "authors": "Vishnu Vijayan, Riyana MS",
        "department": "CE",
        "journal": "Journal of Emerging Technologies and Innovative Research",
        "year": 2018,
        "ISBN_ISSN": "2349-5162",
        "doi": "https://ssrn.com/abstract=3496217"
    },
    {
        "id": 92,
        "title": "Mechanical Strength of Concrete using Bottom Ash as Fine Aggregate",
        "authors": "Vishnu Vijayan, Riyana MS",
        "department": "CE",
        "journal": "International Journal of Current Engineering And Scientific Research",
        "year": 2018,
        "ISBN_ISSN": "2393-8374",
        "doi": "https://ssrn.com/abstract=3570084"
    },
    {
        "id": 93,
        "title": "Intelligent Parking Space Detection and Number Plate Extraction",
        "authors": "Dr. L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits Power and Computing Technologies, ICCPCT 2017",
        "year": 2017,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2017.8074327"
    },
    {
        "id": 94,
        "title": "Automatic Number Plate Localization using Dynamic thresholding and Morphological Operations",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits Power and Computing Technologies, ICCPCT 2017",
        "year": 2017,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2017.8074328"
    },
    {
        "id": 95,
        "title": "Developing Rumor Identification Analysis on Online Social Network with Efficient Cure Search",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits Power and Computing Technologies, ICCPCT 2017",
        "year": 2017,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2017.8074329"
    },
    {
        "id": 96,
        "title": "A Comparative Analysis of various Classification Trees",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits Power and Computing Technologies, ICCPCT 2017",
        "year": 2017,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2017.8074403"
    },
    {
        "id": 97,
        "title": "A NEW APPROACH OF VIDEO CODING USING EWT AND COMBINATION OF H. 264/AVC AND USPIHT",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits Power and Computing Technologies, ICCPCT 2017",
        "year": 2017,
        "ISBN_ISSN": "N/A",
        "doi": "https://www.jardcs.org/abstract.php?id=2449"
    },
    {
        "id": 98,
        "title": "A brief review on torque control of Induction Motor",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits Power and Computing Technologies, ICCPCT 2017",
        "year": 2017,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2017.8074348"
    },
    {
        "id": 99,
        "title": "Clasiification of myopathy and neuropathy EMG signal using neural networks",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits Power and Computing Technologies, ICCPCT 2017",
        "year": 2017,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2017.8074330"
    },
    {
        "id": 100,
        "title": "Modified RVM based land Cover Classification of multispectral satellite images",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Control Theory and Applications",
        "year": 2017,
        "ISBN_ISSN": "Volume 10, Issue 3, pp. 139–147",
        "doi": "https://www.researchgate.net/publication/316684101"
    },
    {
        "id": 101,
        "title": "Optimization of PID Controller for a Nonlinear MIMO System and Comparative Performance Analysis",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Mechanical Engineering & Technology (IJMET)",
        "year": 2017,
        "ISBN_ISSN": "Volume 08, Issue 8, pp. 777 – 787",
        "doi": "https://iaeme.com/MasterAdmin/Journal_uploads/IJMET/VOLUME_8_ISSUE_8/IJMET_08_08_085.pdf"
    },
    {
        "id": 102,
        "title": "An Optimization Tuning Method for Multivariable PID Controller Using SA Algorithm for a MIMO Nonlinear System",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Control Theory and Application, International Science Press",
        "year": 2017,
        "ISBN_ISSN": "10(27), pp. 261-268",
        "doi": "https://serialsjournals.com/abstract/92840_cha-30.pdf"
    },
    {
        "id": 103,
        "title": "A Novel Method for Controlling the Roll Angle of Aircraft using Sliding Mode Control Methodology",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Journal of The Institution of Engineers (India) Series C Springer",
        "year": 2017,
        "ISBN_ISSN": "ISSN (Print): 2250-0545, pp. 50-54",
        "doi": "10.1007/S40032-017-0355-0"
    },
    {
        "id": 104,
        "title": "Video coding on fast curvelet transform and burrows wheeler transform",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2016",
        "year": 2017,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2016.7530364"
    },
    {
        "id": 105,
        "title": "An automated multimodal spectral cluster based segmentation for tumor and lesion detection in PET images",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2016",
        "year": 2017,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2016.7530326"
    },
    {
        "id": 106,
        "title": "A review paper on the elimination of harmonics in multilevel inverters using bioinspired algorithms",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2016",
        "year": 2017,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2016.7530273"
    },
    {
        "id": 107,
        "title": "Optimization of drilling process on Al-SiC Composite using grey relation analysis",
        "authors": "K Vinoth Babu",
        "department": "ME",
        "journal": "Research Paper",
        "year": 2017,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 108,
        "title": "Optimization of parameters in drilling of Al-SiC metal matrix composite",
        "authors": "K Vinoth Babu",
        "department": "ME",
        "journal": "Research Paper",
        "year": 2017,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 109,
        "title": "Experimental study on mechanical and durability properties of concrete with partial replacement of cement by fly ash and GGBS",
        "authors": "Vishnu Vijayan, Divya Shaji",
        "department": "CE",
        "journal": "Lecture Notes in Civil Engineering (Springer)",
        "year": 2021,
        "ISBN_ISSN": "9789811665578",
        "doi": "10.1007/978-981-16-6557-8_35"
    },
    {
        "id": 110,
        "title": "Strengthening of RC Beam Using CFRP Composite",
        "authors": "Vishnu Vijayan, Jasna Jamal",
        "department": "CE",
        "journal": "Lecture Notes in Civil Engineering (Springer)",
        "year": 2021,
        "ISBN_ISSN": "9789811665578",
        "doi": "10.1007/978-981-16-6557-8_36"
    },
    {
        "id": 111,
        "title": "Extraction Of Fire Region From Forest Fire Images Using Color Rules And Texture Analysis",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Emerging Technological Trends, ICETT 2016",
        "year": 2016,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICETT.2016.7873745"
    },
    {
        "id": 112,
        "title": "Detection and Extraction of Roads from Satellite Images Based on Laplacian of Gaussian Operator",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Emerging Technological Trends, ICETT 2016",
        "year": 2016,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICETT.2016.7873747"
    },
    {
        "id": 113,
        "title": "Compression of Map Images Using Code Book Method",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Emerging Technological Trends, ICETT 2016",
        "year": 2016,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICETT.2016.7873748"
    },
    {
        "id": 114,
        "title": "Detecting Tail Lights for Analyzing Traffic During Night Using Image Processing Techniques",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Emerging Technological Trends, ICETT 2016",
        "year": 2016,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICETT.2016.7873751"
    },
    {
        "id": 115,
        "title": "Strength Analysis of Buildings Using Image Processing and SHM Principles",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Emerging Technological Trends, ICETT 2016",
        "year": 2016,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 116,
        "title": "Comparative performance analysis of different controllers for a nonlinear multivariable system",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Emerging Technological Trends, ICETT 2016",
        "year": 2016,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICETT.2016.7873766"
    },
    {
        "id": 117,
        "title": "A choice of FPGA design for three phase sinusoidal pulse width modulation",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Emerging Technological Trends, ICETT 2016",
        "year": 2016,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICETT.2016.7873768"
    },
    {
        "id": 118,
        "title": "Speech Emotion Recognition Using Machine Learning",
        "authors": "Dr. Radhakrishnan. B, Dr. Shine Raj G, Parvathy A Kumar",
        "department": "CSE",
        "journal": "International Journal of Creative Research Thoughts (IJCRT)",
        "year": 2021,
        "ISBN_ISSN": "2320-2882",
        "doi": "https://www.analyticsinsight.net/speech-emotion-recognition-ser-through-machine-learning/"
    },
    {
        "id": 119,
        "title": "Land cover classification of multispectral images using QDA Classifier",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Control, Instrumentation, Communication and Computational Technologies, ICCICCT 2014",
        "year": 2016,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCICCT.2014.6993178"
    },
    {
        "id": 120,
        "title": "Land cover classification using Adaptive Sparse Fusion Classifier",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Control, Instrumentation, Communication and Computational Technologies, ICCICCT 2015",
        "year": 2016,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 121,
        "title": "Spectrum approach based hybrid classifier for classification of ECG Signal.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2015",
        "year": 2016,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2015.7159449"
    },
    {
        "id": 122,
        "title": "Dry sliding wear studies on SiC reinforced functionally graded aluminium matrix composites",
        "authors": "K Vinoth Babu",
        "department": "ME",
        "journal": "Research Paper",
        "year": 2016,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 123,
        "title": "Turbulence Modeling in Hypersonic Flow",
        "authors": "Kim J. Seelan",
        "department": "ME",
        "journal": "Research Paper",
        "year": 2016,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 124,
        "title": "Comparative study on seismic analysis of with and without floating column",
        "authors": "Pooja Suresh, Aiswarya S",
        "department": "CE",
        "journal": "International Journal of Science and Research",
        "year": 2016,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 125,
        "title": "Stero Vision based human detection and targeting.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Conference on Circuits, Power and Computing Technologies, ICCPCT 2015",
        "year": 2015,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2015.7159448"
    },
    {
        "id": 126,
        "title": "Segmentation Driven image Application to 2D–MRI of Kidney.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2015",
        "year": 2015,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2015.7159484"
    },
    {
        "id": 127,
        "title": "A new idea of Video coding using discrete sign coding DSc and motion compensation using HAAR wavelet.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2015",
        "year": 2015,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 128,
        "title": "Comparative assessment of the performance of LQR and SMC methodologies in the control of longitudinal axis of aircraft",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Advances in Intelligent Systems and Computing (AISC Springer Series)",
        "year": 2015,
        "ISBN_ISSN": "Print ISBN 978-81-322-2669-7, Online ISBN 978-81-322-2671-0, Volume 2, pp. 481-490",
        "doi": "10.1007/978-81-322-2671-0_46"
    },
    {
        "id": 129,
        "title": "Comparative evaluation of bioinspired controller for a buck boost converter",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Springer International Conference on Soft Computing Systems, ICSCS 2015",
        "year": 2015,
        "ISBN_ISSN": "N/A",
        "doi": "10.36478/ijscomp.2014.143.150"
    },
    {
        "id": 130,
        "title": "A soft switched single input two output DC-DC Converter for photo voltaic applications",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Springer International Conference on Soft Computing Systems, ICSCS 2015",
        "year": 2015,
        "ISBN_ISSN": "N/A",
        "doi": "10.1049/iet-pel.2013.0977"
    },
    {
        "id": 131,
        "title": "Classification of ECG signals using hybrid feature extraction and classifier with hybrid ABC-GA optimization",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Advances in Intelligent Systems and Computing (AISC Springer Series)",
        "year": 2015,
        "ISBN_ISSN": "Print ISBN 978-81-322-2669-7, Online ISBN 978-81-322-2671-0, Volume 2, pp. 1002-1011",
        "doi": "10.1007/978-81-322-2671-0_94"
    },
    {
        "id": 132,
        "title": "An ANN based intelligent system with ABC –GA optimization for the classification of ECG signals",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Springer International Conference on Soft Computing Systems, ICSCS 2015",
        "year": 2015,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 133,
        "title": "Design and Control of Lateral Axis of Aircraft using Sliding Mode Control Methodology",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Indian Journal of Science and Technology",
        "year": 2015,
        "ISBN_ISSN": "ISSN (Print): 0974-6846",
        "doi": "https://doi.org/10.17485/ijst/2015/v8i24/80161"
    },
    {
        "id": 134,
        "title": "A unique method for controlling the pitch angle of aircraft using sliding mode control methodology",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Control Theory and Applications (IJCTA)",
        "year": 2015,
        "ISBN_ISSN": "ISSN: 0974-5572",
        "doi": "https://doi.org/10.17485/ijst/2015/v8i24/80161"
    },
    {
        "id": 135,
        "title": "Hybrid Features and Classifier for Classification of ECG Signal",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Research Journal Of Applied Sciences, Engineering And Technology",
        "year": 2015,
        "ISBN_ISSN": "9(12)",
        "doi": "https://doi.org/10.19026/rjaset.9.2597"
    },
    {
        "id": 136,
        "title": "Modified Sparse classifier in land cover classification of multi spectral satellite images",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Indian Journal of Science and Technology (IJST)",
        "year": 2015,
        "ISBN_ISSN": "N/A",
        "doi": "https://doi.org/10.17485/ijst/2015/v8i24/85355"
    },
    {
        "id": 137,
        "title": "An ANN Based Intelligent System with ABC-GA Optimization for the Classification of ECG Signals",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Australian Journal of Basic and Applied Sciences",
        "year": 2015,
        "ISBN_ISSN": "ISSN: 1991-8178, Pages: 396-401",
        "doi": "http://www.ajbasweb.com/old/ajbas/2015/Special%20ICSCS/396-401.pdf"
    },
    {
        "id": 138,
        "title": "Investigating the Performance of Adaptive Methods in application to Autopilot of General aviation Aircraft",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Control Theory and Applications",
        "year": 2015,
        "ISBN_ISSN": "Vol 8, No 5, pp 2423-2431 (Scopus Indexed)",
        "doi": "10.2514/6.2010-8013"
    },
    {
        "id": 139,
        "title": "Particle Swarm Optimization based PID controller parameters for multivariable non linear system",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Control Theory and Applications",
        "year": 2015,
        "ISBN_ISSN": "Vol 8, No 5, pp 2247-2252 (Scopus Indexed)",
        "doi": "10.1016/j.cnsns.2010.01.005"
    },
    {
        "id": 140,
        "title": "An Optimization Tuning Method for Multivariable PID Controller Using Artificial Bee Colony Algorithm for Nonlinear System",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Applied Engineering Research",
        "year": 2015,
        "ISBN_ISSN": "Vol 10, No 59, Pg No. 499–502 (Scopus)",
        "doi": "https://www.researchgate.net/publication/317214825"
    },
    {
        "id": 141,
        "title": "Center Boosted Sinusoidal Pulse Width Modulation for Three Phase Voltage Source Inverter",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Journal of Control Theory and Applications",
        "year": 2015,
        "ISBN_ISSN": "Vol 8, No 5, pp 2195-2207",
        "doi": "https://serialsjournals.com/abstract/35848_59-sreeja.pdf"
    },
    {
        "id": 142,
        "title": "FCOMBI Algorithm for Fetal ECG Extraction",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Control Theory and Applications",
        "year": 2015,
        "ISBN_ISSN": "Vol 8, No 5, pp 1997-2003",
        "doi": "https://www.semanticscholar.org/paper/FCOMBI-Algorithm"
    },
    {
        "id": 143,
        "title": "A Soft Switched Single Input Two –Outputs DC-DC Converter for Photovoltaic Applications",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Applied Engineering Research",
        "year": 2015,
        "ISBN_ISSN": "Vol 10, no 59, pp 453-457",
        "doi": "10.1049/iet-pel.2013.0977"
    },
    {
        "id": 144,
        "title": "A Unique method for controlling the Pitch Angle of aircraft using Sliding mode control methodology",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal Control Theory and Application",
        "year": 2015,
        "ISBN_ISSN": "Vol 8, No 2, pp.707-713",
        "doi": "10.1007/s40032-017-0355-0"
    },
    {
        "id": 145,
        "title": "Comparative evaluation of bio inspired controlled for a Buck –Boost converter",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Australian Journal of Basic and Applied Science",
        "year": 2015,
        "ISBN_ISSN": "9(16), pp. 396-401",
        "doi": "http://www.ajbasweb.com/old/ajbas/2015/Special%20ICSCS/396-401.pdf"
    },
    {
        "id": 146,
        "title": "Design and Implementation of robust control methodologies in the control of lateral Axis of aircraft",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Australian Journal of Basic and Applied Science",
        "year": 2015,
        "ISBN_ISSN": "9(16), pp. 77-81",
        "doi": "http://dx.doi.org/10.17485/ijst/2015/v8i24/80161"
    },
    {
        "id": 147,
        "title": "Cuckoo search based threshold optimization for initial seed selection in seeded region growing",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Computational Engineering Research",
        "year": 2015,
        "ISBN_ISSN": "Vol 3, Issue 8, pp. 39-42",
        "doi": "http://www.ijceronline.com/papers/Vol4_issue08/Version-2/G0382039042.pdf"
    },
    {
        "id": 148,
        "title": "Survey Paper On Different Types of Prediction Algorithm For Heart Disease Prediction And Comparative Study On Types of Algorithms used",
        "authors": "Dr. Radhakrishnan. B, Anju Elsa Koshy, Preetha S.L, Sam G Benjamin",
        "department": "CSE",
        "journal": "International Journal of Creative Research Thoughts (IJCRT)",
        "year": 2021,
        "ISBN_ISSN": "2320-2882",
        "doi": "https://ijcrt.org/papers/IJCRT2106315.pdf"
    },
    {
        "id": 149,
        "title": "Spectrum approach based classification of ECG Signal",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2014",
        "year": 2015,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2014.7055006"
    },
    {
        "id": 150,
        "title": "ECG signal feature extraction and classification using Harr wavelet transform and neural network",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2014",
        "year": 2015,
        "ISBN_ISSN": "N/A",
        "doi": "10.1109/ICCPCT.2014.7055005"
    },
    {
        "id": 151,
        "title": "Wavelet transform based land cover classification of satellite Images",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Advances in Intelligent Systems and Computing (AISC Springer Series)",
        "year": 2015,
        "ISBN_ISSN": "Print ISBN 978-81-322-2134-0, Online ISBN 978-81-322-2135-7, Volume 2, pp. 845-854",
        "doi": "10.1007/978-81-322-2135-7_89"
    },
    {
        "id": 152,
        "title": "Comparative study of PI and PID Controller for Non Linear MIMO systems",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Springer - Lecture Notes in Electrical Engineering",
        "year": 2015,
        "ISBN_ISSN": "Print ISBN 978-81-322-2118-0, Online ISBN 978-81-322-2119-7",
        "doi": "10.1007/978-81-322-2119-7_152"
    },
    {
        "id": 153,
        "title": "FPGA based Intelligent Control of AC Motors , Advances in Intelligent Systems and Computing.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "AISC Springer series.",
        "year": 2015,
        "ISBN_ISSN": "ISBN978-81-322-2134-0, Online ISBN978-81-322-2135-7, Volume 2, PP 459-470. (Scopus Indexed)",
        "doi": "10.1007/978-81-322-2135-7_49"
    },
    {
        "id": 154,
        "title": "Classification of ECG Signal using Hybrid Feature extraction and Neural network classifier.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Springer - Lecture notes in Electrical Engineering",
        "year": 2014,
        "ISBN_ISSN": "Print ISBN978-81-322-2118-0, Online ISBN978-81-322-2119-7, Volume 1, PP 1537-1544. (Scopus Indexed)",
        "doi": "https://doi.org/10.1007/978-81-322-2119-7_150"
    },
    {
        "id": 155,
        "title": "An analysis of Various edge detection techniques on illuminant variant images , Advances in Intelligent Systems and Computing.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "AISC Springer series.",
        "year": 2014,
        "ISBN_ISSN": "Print ISBN978-81-322-2134-0, Online ISBN978-81-322-2135-7, Volume 2, PP 521-529. (Scopus Indexed)",
        "doi": "10.1007/978-81-322-2135-7_56"
    },
    {
        "id": 156,
        "title": "Implementation of ARM processor based online learning neural network controller for Buck-Boost Converter, Lecture notes in Electrical Engineering.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Lecture notes in Electrical Engineering - Springer series.",
        "year": 2014,
        "ISBN_ISSN": "Print ISBN978-81-322-2118-0, Online ISBN978-81-322-2119-7, PP 1517-1524. (Scopus Indexed)",
        "doi": "10.1007/978-81-322-2119-7_148"
    },
    {
        "id": 157,
        "title": "Investigation and Control of Principal axis of aircraft using robust method, Lecture notes in Electrical Engineering.",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Lecture notes in Electrical Engineering - Springer series.",
        "year": 2014,
        "ISBN_ISSN": "Print ISBN978-81-322-2118-0, Online ISBN978-81-322-2119-7, PP 1557-1564. (Scopus Indexed)",
        "doi": "10.1007/978-81-322-2119-7_152"
    },
    {
        "id": 158,
        "title": "Cuckoo Search based color Image Segmentation using seeded Region, Lecture notes in Electrical Engineering",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Lecture notes in Electrical Engineering",
        "year": 2014,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 159,
        "title": "Comparative Evaluation of Intelligent Controller for a Buck-Boost Converter",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Soft Computing (IJSC)",
        "year": 2014,
        "ISBN_ISSN": "Volume 9, Issue 3, Pages 143-150",
        "doi": "10.36478/ijscomp.2014.143.150"
    },
    {
        "id": 160,
        "title": "Land Cover Classification of multispectral satellite images using SVM Classifier",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Computational Engineering (IJCER)",
        "year": 2014,
        "ISBN_ISSN": "ISSN: 2277-3878, Volume 9, Number 26, Pages 9467–9472",
        "doi": "10.17485/ijst/2015/v8i24/85355"
    },
    {
        "id": 161,
        "title": "Design of PI Controller for Buck-Boost Converter using Bacteria Foraging Optimization algorithm",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Applied Engineering Research",
        "year": 2014,
        "ISBN_ISSN": "Vol 9, No 24, Pages 8065–8069",
        "doi": "https://www.ripublication.com/Volume/ijaerv9n24spl.htm"
    },
    {
        "id": 162,
        "title": "Matrix Converter based Unified Power Quality Conditioner for Power Quality Improvement in Utility",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Research Journal of Applied Sciences, Engineering and Technology",
        "year": 2014,
        "ISBN_ISSN": "N/A",
        "doi": "10.36478/rjasci.2014.174.180"
    },
    {
        "id": 163,
        "title": "The Novel Approach of Matrix Converter Based Shunt Active Filter for Harmonic Load",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Journal of Environmental Science, Computer Science and Engineering Technology",
        "year": 2014,
        "ISBN_ISSN": "Vol 2, No 3, Pages 427–435",
        "doi": "https://www.jecet.org/download_frontend.php?id=112&table=Archive"
    },
    {
        "id": 164,
        "title": "An Optimal Feature Extraction Technique for Illuminant, Rotation Variant Images",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2013",
        "year": 2014,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 165,
        "title": "Adaptive Neuro –Fuzzy Inference System for Classification of ECG signal",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2013",
        "year": 2014,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1109/ICCPCT.2013.6528989, http://ieeexplore.ieee.org/document/6528989/"
    },
    {
        "id": 166,
        "title": "Water storage and Distribution system for Pharmaceuticals using PLC and SCADA",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2013",
        "year": 2014,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1109/ICCPCT.2013.6528951, http://ieeexplore.ieee.org/document/6528951/"
    },
    {
        "id": 167,
        "title": "Optimized Design of ZVCS Switched Non Isolated Dc-Dc Boost Converter with High Voltage Gain",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2013",
        "year": 2014,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1109/ICCPCT.2013.6528924, http://ieeexplore.ieee.org/document/6528924/"
    },
    {
        "id": 168,
        "title": "Novel Unified Power Quality Conditioning system for power quality improvement in a Non linear load",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2013",
        "year": 2014,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1109/ICCPCT.2013.6528852, http://ieeexplore.ieee.org/document/6528852/"
    },
    {
        "id": 169,
        "title": "Experimental Evaluation of a random frequency PWM Inverter scheme",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2013",
        "year": 2013,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1109/ICCPCT.2013.6529005, http://ieeexplore.ieee.org/document/6529005/"
    },
    {
        "id": 170,
        "title": "A Novel Unified Power Quality Conditioning system for power quality Improvement and Bi directional Power Flow control for windmill",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Global Journal of Researches in Engineering Electrical and Electronics Engineering",
        "year": 2013,
        "ISBN_ISSN": "Vol 13, Issue 7, pp 41-47",
        "doi": "http://dx.doi.org/10.36478/ijssceapp.2014.19.25"
    },
    {
        "id": 171,
        "title": "Comparison of PWM control techniques for a 3 ph Inverter using field programmable Gate array",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Life Science Journal, pp 2011-2018, Impact Factor -0.184",
        "year": 2013,
        "ISBN_ISSN": "N/A",
        "doi": "http://www.lifesciencesite.com/lsj/life1002/283_B01002life1002_2011_2018.pdf"
    },
    {
        "id": 172,
        "title": "A Novel NSCT based illumination Invariant extraction with optimized edge detection technique for face recognition technique for face recognition",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Computer Applications",
        "year": 2013,
        "ISBN_ISSN": "Vol 70, no 3, pp 7-10",
        "doi": "https://doi.org/10.5120/11940-7733"
    },
    {
        "id": 173,
        "title": "Optimised Flight Control System with Fault Tolerance for an Unmanned aerial Vehicle",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Computing, Electronics and Electrical Technologies ICCEET 2012",
        "year": 2013,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1109/ICCEET.2012.6203835, http://ieeexplore.ieee.org/document/6203835/"
    },
    {
        "id": 174,
        "title": "Performance Improvement for a real time medical diagnosis system",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Computing, Electronics and Electrical Technologies ICCEET 2012",
        "year": 2013,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1109/ICCEET.2012.6203837, http://ieeexplore.ieee.org/document/6203837/"
    },
    {
        "id": 175,
        "title": "Dermosopic Image segmentation and Classification using Machine Learning Algorithm",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Computing, Electronics and Electrical Technologies ICCEET 2012",
        "year": 2013,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1109/ICCEET.2012.6203834, http://ieeexplore.ieee.org/document/6203834/"
    },
    {
        "id": 176,
        "title": "Image Segmentation based on Genetic algorithm for region growth and region merging",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Computing, Electronics and Electrical Technologies ICCEET 2012",
        "year": 2013,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1109/ICCEET.2012.6203833, http://ieeexplore.ieee.org/document/6203833/"
    },
    {
        "id": 177,
        "title": "Implementation of a FPGA based Hybrid RF-THI PWM Control for an Inverter –Fed Induction Motor",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Review on Modeling and Simulation, Vol.5, No.6, pp 2420–2425",
        "year": 2013,
        "ISBN_ISSN": "N/A",
        "doi": "http://dx.doi.org/10.11591/ijpe ds.v3i2.2895 (Scopus Indexed)"
    },
    {
        "id": 178,
        "title": "Recent Developments EDM – A Review",
        "authors": "Kim J. Seelan",
        "department": "ME",
        "journal": "Research Paper",
        "year": 2013,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 179,
        "title": "Mode Choice Behavior of Commuters in Thiruvananthapuram City",
        "authors": "R. Ashalatha; V. S. Manju; Arun Baby Zacharia",
        "department": "CE",
        "journal": "Journal of Transportation Engineering, Part A: Systems, (May 2013)",
        "year": 2013,
        "ISBN_ISSN": "2473-2907",
        "doi": "DOI:10.1061/(ASCE)TE.1943-5436.0000533"
    },
    {
        "id": 180,
        "title": "Fuzzy Bang –Bang Control with ANN based voltage Flicker Mitigation using DVR",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "ARPN Journal of Engineering and Applied Sciences, Vol.7, No.7, pp.926-931",
        "year": 2012,
        "ISBN_ISSN": "N/A",
        "doi": "http://www.arpnjournals.com/jeas/research_papers/rp_2012/jeas_0712_742.pdf"
    },
    {
        "id": 181,
        "title": "Adaptive ANN Extraction for voltage Flicker Estimation and Mitigation Using IDVR",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "ARPN Journal of Engineering and Applied Sciences, Vol.7, No.7, pp.860-866",
        "year": 2012,
        "ISBN_ISSN": "N/A",
        "doi": "http://www.arpnjournals.com/jeas/research_papers/rp_2012/jeas_0712_733.pdf"
    },
    {
        "id": 182,
        "title": "Valantina Stephen(2012), “Field programmable Gate Array based RF-THI Pulse Width Modulation Control for three phase Inverter using Matlab Model sim co simulation",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "American Journal of Applied Sciences © 2012 Science Publications, Vol.9, Issue 11, pp.1802-1812",
        "year": 2012,
        "ISBN_ISSN": "N/A",
        "doi": "https://doi.org/10.3844/ajassp.2012.1802.1812 (Scopus Indexed)"
    },
    {
        "id": 183,
        "title": "Real Time Implementation of hydroelectric power plant using PLC and SCADA",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Engineering Research and Applications (IJERA), Vol.2, Issue 3, May-June 2012, pp.899-902",
        "year": 2012,
        "ISBN_ISSN": "N/A",
        "doi": "https://citeseerx.ist.psu.edu/viewdoc/download?doi=10.1.1.417.2100&rep=rep1&type=pdf (Scopus Indexed)"
    },
    {
        "id": 184,
        "title": "Image steganography using MOD-4 embedding algorithm based on image contrast",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Signal Processing, Communication, Computing and Networking Technologies",
        "year": 2012,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1109/ICSCCN.2011.6024576, http://ieeexplore.ieee.org/document/6024576 (Scopus Indexed)"
    },
    {
        "id": 185,
        "title": "Efficient compression of Encrypted Grayscale Images",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Signal Processing, Communication, Computing and Networking Technologies",
        "year": 2012,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1109/ICSCCN.2011.6024615, http://ieeexplore.ieee.org/document/6024615"
    },
    {
        "id": 186,
        "title": "Intelligent fuzzy system based Dermoscopic Image segmentation for Melanoma Detection",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "2nd IET International Conference on Sustainable Energy and Intelligent System, SEISCON",
        "year": 2012,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1049/cp.2011.0461, http://ieeexplore.ieee.org/document/6143410/"
    },
    {
        "id": 187,
        "title": "GPS Based Autonomous Flight Control System for an Unmanned Airship",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Proceedings of eight control Instrumentation System conference",
        "year": 2012,
        "ISBN_ISSN": "N/A",
        "doi": "https://www.ripublication.com/aas-spl/aasavspl1_02.pdf"
    },
    {
        "id": 188,
        "title": "Dermosopic Image segmentation using Machine learning algorithm",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "American Journal of Applied Sciences © 2011 Science Publications (11), pp 1159-1168",
        "year": 2012,
        "ISBN_ISSN": "N/A",
        "doi": "https://doi.org/10.1109/ICCEET.2012.6203834 (Scopus Indexed)"
    },
    {
        "id": 189,
        "title": "Fabrication and Optimization of Drilling Parameters in Heat Treated SiC Reinforced Functionally Graded Al Composites Using Taguchi Method",
        "authors": "K Vinoth Babu",
        "department": "ME",
        "journal": "Research Paper",
        "year": 2012,
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 190,
        "title": "Intelligent Tuning System for a Smart Car",
        "authors": "DARSANA S BABU",
        "department": "ECE",
        "journal": "IJCA Proceedings",
        "year": 2012,
        "ISBN_ISSN": "ISBN: 973-93-80872-02-3",
        "doi": "http://www.ijcaonline.org/proceedings/icett/number4/9858-1038"
    },
    {
        "id": 191,
        "title": "Image steganography using mod-4 embedding algorithm based on image contrast",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Current Research, Vol.3, Issue no.6, pp.134-138",
        "year": 2011,
        "ISBN_ISSN": "N/A",
        "doi": "https://doi.org/10.1109/ICSCCN.2011.6024576"
    },
    {
        "id": 192,
        "title": "Investigation on dermoscopic image segmentation using fuzzy clustering technique",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Advanced Research in Computer Science, Vol.2, Issue no.2, pp.1-7",
        "year": 2011,
        "ISBN_ISSN": "N/A",
        "doi": "https://doi.org/10.26483/ijarcs.v2i2.436"
    },
    {
        "id": 193,
        "title": "Comparison of segmentation algorithms for melanoma diagnosis in dermoscopic process",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Conference on Emerging Trends in Engineering Technologies",
        "year": 2011,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1109/ISTSP.2008.2011119"
    },
    {
        "id": 194,
        "title": "Development of high efficiency soft switching double forward converter systems",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Nice Journal of Emerging Technologies, Vol.1, Issue no.1, pp.66-73",
        "year": 2011,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1007/s00202-017-0581-8"
    },
    {
        "id": 195,
        "title": "Implementation of multi resonant forward converter using embedded controller",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Engineering Research & Industrial Applications, Vol.2, No.2, pp.125-133",
        "year": 2011,
        "ISBN_ISSN": "N/A",
        "doi": "http://www.ascent-journals.com/IJERIA/Vol2No2/Page%2011.pdf"
    },
    {
        "id": 196,
        "title": "Digital simulation of high efficiency multi resonant forward converter using simulink",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "International Journal of Applied Engineering Research, Vol.4, No.1, pp.35-40",
        "year": 2011,
        "ISBN_ISSN": "N/A",
        "doi": "https://www.ripublication.com/ijaerv4/ijaerv4n1_4.pdf (Scopus Indexed)"
    },
    {
        "id": 197,
        "title": "Comparative assessment of linear quadratic and sliding mode control methodologies in the control lateral axis of aircraft",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Circuits, Power and Computing Technologies, ICCPCT 2015",
        "year": 2011,
        "ISBN_ISSN": "N/A",
        "doi": "DOI: 10.1109/ICCPCT.2015.7159483, http://ieeexplore.ieee.org/document/7159483 (Scopus)"
    },
    {
        "id": 198,
        "title": "A Survey on Breast Cancer Prediction Using Data Mining Techniques",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Emerging Devices and Smart Systems",
        "year": 2010,
        "ISBN_ISSN": "N/A",
        "doi": "https://ieeexplore.ieee.org/xpl/mostRecentIssue.jsp?punumber=8520539, DOI: 10.1109/ICEDSS.2018.8544"
    },
    {
        "id": 199,
        "title": "A Survey on Mining Social Media Data for Understanding Drug Usage",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Emerging Devices and Smart Systems",
        "year": 2009,
        "ISBN_ISSN": "N/A",
        "doi": "https://ieeexplore.ieee.org/xpl/mostRecentIssue.jsp?punumber=8520539"
    },
    {
        "id": 200,
        "title": "Study on Road Accidents Using Data Mining Technology",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "IEEE International Conference on Emerging Devices and Smart Systems",
        "year": 2009,
        "ISBN_ISSN": "N/A",
        "doi": "https://ieeexplore.ieee.org/xpl/mostRecentIssue.jsp?punumber=8520539"
    },
    {
        "id": 201,
        "title": "Evaluation of Arm Processor-based Bionic Intelligent Controller for a Buck-boost Converter",
        "authors": "Dr.L PadmaSuresh",
        "department": "CSE",
        "journal": "Research Journal of Applied Sciences, Engineering and Technology, 10(7)",
        "year": 2009,
        "ISBN_ISSN": "Pages 750-757",
        "doi": "DOI: 10.19026/rjaset.10.2427"
    },
    {
        "id": 202,
        "title": "Basics of Mechanical Engineering",
        "authors": "J.Benjamin",
        "department": "ME",
        "journal": "N/A",
        "year": "N/A",
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    },
    {
        "id": 203,
        "title": "Basics of Mechanical Engineering",
        "authors": "J.Benjamin",
        "department": "ME",
        "journal": "N/A",
        "year": "N/A",
        "ISBN_ISSN": "N/A",
        "doi": "N/A"
    }




];





const Publications = () => {
    const [activeTab, setActiveTab] = useState('recent');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('year');

    const filterAndSortData = (data) => {
        let filteredData = data;
        
        if (searchTerm) {
            filteredData = data.filter(item =>
                item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.authors.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.journal.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.department.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (sortBy === 'year') {
            filteredData.sort((a, b) => b.year - a.year);
        } else if (sortBy === 'title') {
            filteredData.sort((a, b) => a.title.localeCompare(b.title));
        } else if (sortBy === 'author') {
            filteredData.sort((a, b) => a.authors.localeCompare(b.authors));
        }

        return filteredData;
    };

    const currentData = activeTab === 'recent' ? journalData2024 : journalDataOlder;
    const displayData = filterAndSortData(currentData);

    const renderTable = (data) => (
        <div className="table-wrapper">
            <table className="publications-table">
                <thead>
                    <tr>
                        <th>Sl. No</th>
                        <th>Title</th>
                        <th>Author(s)</th>
                        <th>Department</th>
                        <th>Journal / Conference</th>
                        <th>Year</th>
                        <th>ISSN</th>
                        <th>DOI / Link</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr key={item.id}>
                            <td data-label="Sl. No">{index + 1}</td>
                            <td data-label="Title" className="title-cell">{item.title}</td>
                            <td data-label="Author(s)" className="author-cell">{item.authors}</td>
                            <td data-label="Department">{item.department}</td>
                            <td data-label="Journal / Conference" className="journal-cell">{item.journal}</td>
                            <td data-label="Year">{item.year}</td>
                            <td data-label="ISSN" className="issn-cell">{item.ISSN || item.ISBN_ISSN}</td>
                            <td data-label="DOI / Link" className="doi-cell">
                                {item.doi && (
                                    <a href={item.doi.startsWith('http') ? item.doi : `https://doi.org/${item.doi}`} 
                                       target="_blank" 
                                       rel="noopener noreferrer"
                                       className="doi-link">
                                        View
                                    </a>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    return (
        <div className="publications-container">
            <div className='space1'></div>
            <div className="hero-section2" style={{ backgroundImage: `url(${bmceAboutBg})` }}>
                <div className="hero-overlay">
                    <h1 className="hero-title">Publications</h1>
                 </div>
            </div>

            <div className="content-section">
                <div className="controls-section">
                    <div className="search-sort-container">
                        <div className="search-container">
                            <input
                                type="text"
                                placeholder="Search publications..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                            <span className="search-icon">🔍</span>
                        </div>

                        <div className="sort-container">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="sort-select"
                            >
                                <option value="year">Sort by Year</option>
                                <option value="title">Sort by Title</option>
                                <option value="author">Sort by Author</option>
                            </select>
                        </div>
                    </div>

                    <div className="tab-container">
                        <button
                            className={`tab-button ${activeTab === 'recent' ? 'active' : ''}`}
                            onClick={() => setActiveTab('recent')}
                        >
                            Publications List No:1
                        </button>
                        <button
                            className={`tab-button ${activeTab === 'older' ? 'active' : ''}`}
                            onClick={() => setActiveTab('older')}
                        >
                            Publications List No:2
                        </button>
                    </div>
                </div>

                <div className="results-info">
                    <p>Showing {displayData.length} publications</p>
                </div>

                {renderTable(displayData)}

                <div className="download-section">
                    <a
                        href="/pdf/journalbooks_list.pdf"
                        download
                        className="download-btn"
                    >
                        📄 Download Complete Publications List (PDF)
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Publications;