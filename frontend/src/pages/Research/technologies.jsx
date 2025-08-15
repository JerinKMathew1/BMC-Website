import React from "react";
import "./technologies.css";

const BmcTechnologies = () => {
    return (
        <div className="bmc-container">
           
            <div className="bmc-card">
                <h1 className="bmc-title">BMC Technologies</h1>

                <p className="bmc-intro">
                    Officially launched in <strong>Jan 2015</strong>, BMC Technologies is a
                    venture of student entrepreneurs registered under the BMC Student
                    Entrepreneur's Society and managed by Baselios Mathews II College of
                    Engineering, Sasthamcotta, Kollam.
                </p>

                <p>
                    It is an in-house product development unit utilizing the benefits of the
                    Innovation & Entrepreneurship Development Centre (IEDC) through
                    Technopark-Technology Business Incubator (T-TBI). The initiative nurtures
                    young student entrepreneurs to establish a thriving entrepreneurial
                    ecosystem on campus. The venture focuses on:
                </p>

                <ul className="bmc-focus-list">
                    <li>Applet applications</li>
                    <li>Consumer electronics</li>
                    <li>Robotics</li>
                    <li>Energy systems</li>
                    <li>Mechatronics</li>
                    <li>Instrumentation</li>
                </ul>

                <p>
                    BMC Technologies fosters entrepreneurship in young minds and offers a
                    comprehensive suite of services to intensify technology utilization and
                    support startups.
                </p>

                <section className="bmc-section">
                    <h2 className="bmc-subtitle">Executive Committee</h2>
                    <ol className="bmc-committee-list">
                        <li>The Administrator, BMC – President</li>
                        <li>The Director, Principal & Vice Principal, BMC – Vice-Presidents</li>
                        <li>The Placement Officer, BMC – Secretary</li>
                        <li>The Project Manager, BMC – Joint Secretary</li>
                        <li>The Counselling Head, BMC – Treasurer</li>
                        <li>
                            All Heads of Departments, Finance Officer, nominated staff & student
                            from each department – Executive Members
                        </li>
                    </ol>
                </section>

                <section className="bmc-section">
                    <h2 className="bmc-subtitle">Products Launched</h2>
                    <p>
                        During the official launch of BMC Technologies, four student-developed
                        products were released and are now available in the consumer market:
                    </p>
                    <ul className="bmc-products-list">
                        <li>7 Watt LED Bulbs</li>
                        <li>Fully Automated Home Security System</li>
                        <li>Automatic Bell</li>
                        <li>Water Pump Auto Actuator</li>
                    </ul>

                    <p className="bmc-closing">
                        BMC Technologies aims to release similar products developed by student
                        ventures every quarter. Notably, BMC LED Panel lights were launched in
                        June 2015.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default BmcTechnologies;