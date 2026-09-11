import React from 'react'

const About = () => {
  return (
    <>
    <section className='w-full h-dvh  px-25 py-25 bg-[var(--text-color)]'>
      <div className='w-full h-full flex flex-col items-center gap-y-15'>
        <div className='w-full h-max flex flex-col gap-y-6'>
          <div className='w-full h-max flex justify-between items-center'>
            <div className='max-w-[600px]'>
                <span className="heading text-xl font-bold capitalize text-foreground">about me</span>
                <h2 className="heading text-8xl font-bold text-[var(--second-text-color)]">About</h2>
                <p className="heading text-xl font-bold  text-[var(--second-text-color)]">Here are some of the projects I've worked on. Each one represent my step in my journey of learning. Building and growing as a developer.</p>
            </div>
          </div>
        </div>


      </div>
    </section>

    </>
  )
}

export default About
