import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const centercards = [
  {
    imagePath: "/assets/icons/html5.svg",
    percent: "98%",
    bar: "98%"
  },
  {
    imagePath: "/assets/icons/next.svg",
    percent: "40%",
    bar: "40%"
  },
  {
    imagePath: "/assets/icons/css.svg",
    percent: "90%",
    bar: "90%"
  },
]
const leftcards = [
  {
    imagePath: "/assets/icons/html5.svg",
    percent: "98%",
    bar: "98%"
  },
  {
    imagePath: "/assets/icons/next.svg",
    percent: "40%",
    bar: "40%"
  },
  {
    imagePath: "/assets/icons/css.svg",
    percent: "90%",
    bar: "90%"
  },
  {
    imagePath: "/assets/icons/node.svg",
    percent: "40%",
    bar: "40%"
  },
]
const middlecards = [
  {
    imagePath: "/assets/icons/javascript.svg",
    percent: "75%",
    bar: "75%"
  },
  {
    imagePath: "/assets/icons/react.svg",
    percent: "50%",
    bar: "50%"
  },
  {
    imagePath: "/assets/icons/bootstrap.svg",
    percent: "95%",
    bar: "95%"
  },
]
const rightcards = [
  {
    imagePath: "/assets/icons/tailwind.svg",
    percent: "90%",
    bar: "90%"
  },
  {
    imagePath: "/assets/icons/figma.svg",
    percent: "30%",
    bar: "30%"
  },
]

const Skills = () => {
  return (
    <>
    <section className="Skills w-full h-[150vh] lg:h-dvh bg-[var(--background)] text-[var(--text-color)] flex flex-col justify-between items-center py-25 px-25" id="Skills">
      <h2 className="heading text-8xl font-bold h-[10vh]">Skills</h2>
      <div className="w-full h-[25vh] flex justify-center">

        <div className="skills-main-center w-full h-full flex justify-around items-center " >
          {centercards.map((centercard, i) => (
            <div className="progress-bar h-[100px] w-[25%] flex flex-col justify-start border-b border-[var(--foreground)]" key={i}>
                <div className="skill-info h-[55%] w-full flex justify-between items-center">
                    <span className='w-[50px]'><img src={centercard.imagePath} alt={centercard.imagePath} /></span>
                    <p className="percentage">{centercard.percent}</p>
                </div>
                <div className="bar relative h-[15%] bg-[var(--foreground)] rounded-full">
                    <span className="progress absolute h-full bar bg-[var(--text-color)] shadow-[0_0_20px_var(--text-color)] rounded-full" style={{ width: centercard.bar }}></span>
                </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row w-full h-[60vh] ">
        <div className="skills-main-left w-full h-[90%] flex flex-col gap-y-10 items-center justify-between" >
          <h3 className='text-4xl text-left w-[70%] font-bold'>Languages</h3>
          <div className='w-full flex flex-col items-center h-[90%] justify-evenly '>
          {leftcards.map((leftcard, i) => (
            <div className="progress-bar h-[70px] w-[70%] flex flex-col justify-between" key={i}>
                <div className="skill-info h-[75%] w-full flex justify-between items-center">
                    <span className='w-[40px]'><img src={leftcard.imagePath} alt={leftcard.imagePath} /></span>
                    <p className="percentage">{leftcard.percent}</p>
                </div>
                <div className="bar relative h-[20%] bg-[var(--foreground)] rounded-full">
                    <span className="progress absolute h-full bar bg-[var(--text-color)] shadow-[0_0_20px_var(--text-color)] rounded-full" style={{ width: leftcard.bar }} ></span>
                </div>
            </div>
          ))}
          </div>
        </div>

        <div className="skills-main-middle w-full h-[90%] flex flex-col gap-y-10 items-center justify-start border-l border-[var(--foreground)]">
          <h3 className='text-4xl text-left w-[70%] font-bold'>Libraries</h3>
          <div className='w-full flex flex-col items-center h-[90%] justify-evenly'>
          {middlecards.map((middlecard, i) => (
            <div className="progress-bar h-[70px] w-[70%] flex flex-col justify-between" key={i}>
                <div className="skill-info h-[75%] w-full flex justify-between items-center">
                    <span className='w-[40px]'><img src={middlecard.imagePath} alt={middlecard.imagePath} /></span>
                    <p className="percentage">{middlecard.percent}</p>
                </div>
                <div className="bar relative h-[20%] bg-[var(--foreground)] rounded-full">
                    <span className="progress absolute h-full bar bg-[var(--text-color)] shadow-[0_0_20px_var(--text-color)] rounded-full" style={{ width: middlecard.bar }}></span>
                </div>
            </div>
          ))}
          </div>
        </div>


        <div className="skills-main-left w-full h-[90%] flex flex-col gap-y-10 items-center justify-start border-l border-[var(--foreground)]">
          <h3 className='text-4xl text-left w-[70%] font-bold'>Frameworks</h3>
          <div className='w-full flex flex-col items-center h-[90%] justify-evenly'>
          {rightcards.map((rightcard, i) => (
            <div className="progress-bar h-[70px] w-[70%] flex flex-col justify-between" key={i}>
                <div className="skill-info h-[75%] w-full flex justify-between items-center">
                    <span className='w-[40px]'><img src={rightcard.imagePath} alt={rightcard.imagePath} /></span>
                    <p className="percentage">{rightcard.percent}</p>
                </div>
                <div className="bar relative h-[20%] bg-[var(--foreground)] rounded-full">
                    <span className="progress absolute h-full bar bg-[var(--text-color)] shadow-[0_0_20px_var(--text-color)] rounded-full" style={{ width: rightcard.bar }}></span>
                </div>
            </div>
          ))}
          </div>
        </div>
      </div>
      
      {/* <div   className="lower-skills-box">
          <div   className="professional-left">
              <div   className="lower-box">
                  <div   className="circle" data-percent="79"></div>
                  <div   className="text">
                      <big   className="numbers" id="one"></big>
                      <small>Team work</small>
                      <p>Collaborative team player, with experience in group projects and working in diverse teams.
                      </p>
                  </div>
              </div>
              <div   className="lower-box">                        
                  <div   className="circle" data-percent="88"></div>
                   <div   className="text">
                      <big   className="numbers" id="two"></big>
                      <small>Emotional Intelligence</small> 
                      <p>Strong at managing emotions, understanding others' feelings, and fostering positive relationships for a collaborative work environment</p>
                 
                   </div>
              </div>
          </div>
          <div   className="professional-right">
              <div   className="lower-box">
                  <div   className="circle" data-percent="70"></div>
                   <div   className="text">
                      <big   className="numbers" id="three"></big>
                      <small>Problem-Solving</small> 
                      <p>Strong analytical thinking and problem-solving abilities to troubleshoot and resolve issues.</p>
                 
                   </div>
              </div>
              <div   className="lower-box">                        
                  <div   className="circle"  data-percent="65"></div>
                   <div   className="text">
                      <big   className="numbers" id="four"></big>
                      <small>Attention to Detail</small> 
                      <p>I ensure precision in every aspect of my work, from clean code to pixel-perfect designs. By thoroughly testing and reviewing, I deliver high-quality, error-free web applications that provide a seamless user experience.</p>
                 
                   </div>
              </div>
          </div>
      </div> */}
    </section>
    
    </>
  )
}

export default Skills
