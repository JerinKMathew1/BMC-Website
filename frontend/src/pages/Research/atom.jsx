import React from "react";
import "./atom.css";
import atom from '../../assets/img_conferences/atom.jpg';

const AtomProject = () => {
  return (
    <div className="atom-container">
      <header className="atom-header">
        <h1 className="title">സോഫിയയുടെ അനിയൻ, ആറ്റം!</h1>
        <div className="title-underline"></div>
      </header>
      
      <main className="atom-content">
        <div className="atom-image-wrapper">
          <img 
            src={atom} 
            alt="ATOM Project - Humanoid Robot" 
            className="atom-image"
            loading="lazy"
          />
          <div className="image-caption">
            ATOM - The Humanoid Robot Project
          </div>
        </div>
        
        <article className="atom-text">
          <section className="intro-section">
            <h2 className="section-title">Project Overview</h2>
            <p>
              The graph on the development that the world has achieved until today shows an
              extension to our laziness or points out the tendency to switch on to a digital world.
              Moreover, we have come across many situations where we feel that time swallows us,
              and at those circumstances we all might have said, "If a robot would have been there
              to do our work simply?" Do you...? Yes... There launches our project to make this
              illusion into reality.
            </p>
          </section>

          <section className="technical-section">
            <h2 className="section-title">Technical Implementation</h2>
            <p>
              The paper presents a robot which is able to imitate various movements. The use of
              compact human model reduces the complexity in computation. The paper focuses on
              humanoid robot, which is capable of imitating human body motions in real-time. In order
              to reduce the complexity, a solid human model is used for imitating body movements.
              In our project we consider the end effector as hand particularly.
            </p>
          </section>

          <section className="sensor-section">
            <h2 className="section-title">Sensor Technology</h2>
            <p>
              The human motion is captured with <strong>InvenSense MPU-6050 sensor</strong> consisting of 3-axis
              gyroscope & accelerometer on the same silicon die, attached to the individual body
              parts. In addition, our prototype is capable of measuring the distance from the obstacles
              in front of it. It can even sense the color of the objects ahead of the detector, along
              with pre-programmed speaking ability.
            </p>
          </section>

          <section className="application-section">
            <h2 className="section-title">Real-world Applications</h2>
            <p>
              As we know that there are numerous risk-prone areas where human works, the employment
              of robots could save the life of humans, which led to <strong>ATOM - The Humanoid</strong>.
            </p>
          </section>

          <section className="implementation-section">
            <h2 className="section-title">Arduino Implementation</h2>
            <p>
              ATOM is driven by <strong>Arduino platform</strong>. The prototype is embedded with movements about
              up & down (pitch) and tilt (roll) motions. These motions are made practical to both head
              and arms. Motions are executed through simple Arduino programming. Motions are later
              experimented with the use of InvenSense attached to the arm and forehead of the
              instructor. Movements made by the instructor activate the MEMS grabber bounded in the sensor.
            </p>
          </section>
        </article>
      </main>
      
      <footer className="atom-footer">
        <div className="project-meta">
          <span className="meta-item">Project: ATOM Humanoid Robot</span>
          <span className="meta-item">Technology: Arduino + MPU-6050</span>
        </div>
      </footer>
    </div>
  );
};

export default AtomProject;