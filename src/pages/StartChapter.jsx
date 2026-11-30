import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Bubbles from '../components/Bubbles'
import Tag from '../components/Tag'
import InteractiveTag from '../components/InteractiveTag'
export default function StartChapter() {
  const steps = [
    {
      index: 1,
      title: "Register",
      description: "Get involved in the Oceanography Community and let us know about your chapter by filling out our form! Join our discord for support and monthly check ins."
    },
    {
      index: 2,
      title: "Spread the Word",
      description: "Our chapter leaders and executive team will help you gain members and encourage others to get involved in oceanography. "
    },
    {
      index: 3,
      title: "Implement the Curriculum",
      description: "Go through our interactive lessons and activites with your chapter! Have fun while learning about oceanography."
    },
    {
      index: 4,
      title: "Share your Results",
      description: "If you build any other curriculum for your chapter, share it with the oceanography community. Join monthly check-in calls and participate in group volunteer opportunities."
    }
  ]
   return (
    <div className="min-h-screen bg-white bg-[radial-gradient(#e8e6ff_1.5px,transparent_1.5px)] [background-size:30px_30px] font-['Marmelad',sans-serif] text-slate-800 m-0 p-0">      
    <Navbar />
    <main>  
<section id="aboutUs" className="bg-[#9faeff] h-[35vh] overflow-hidden background-[#9faeff] py-20 px-6 md:px-12 relative flex flex-col justify-center">
       <h1 className="text-center text-white text-6xl md:text-[100px] m-0 leading-none">Start A Chapter</h1>
        </section>
         <svg 
  className="relative block w-full mt-0 rotate-180"
  xmlns="http://www.w3.org/2000/svg" 
  viewBox="0 0 1440 320"
>
  <path 
    fill="#9faeff" 
    fillOpacity="1" 
    d="M0,192L80,186.7C160,181,320,171,480,181.3C640,192,800,224,960,218.7C1120,213,1280,171,1360,149.3L1440,128L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
  />
</svg>
<div className ="py-[20px] px-[100px]">
<h2 className="font-bold" style={{ color: 'var(--blue)', fontSize: 'var(--h2size)' }}>What is an Oceanography Chapter and Why Should You Start One?</h2>
<p style={{ color: 'var(--text', fontSize: 'var(--parSize)'}}>Starting your own oceanography club chapter is the perfect way to build awareness for the ocean and marine ecosystems in your community while gaining leadership and joining a community of fellow ocean enthusiasts! An oceanography chapter is a group of people passionate about oceanography who work together to learn about marine ecosystems and how to protect them. This can take the form of a class, school club, study, group, etcetera. As a club manager, your job is to use the general Oceanography Club curriculum and resources within your chapter to help encourage understanding of ocean ecosystems. You will maintain correspondence with other oceanography chapter leaders to share strategies, techniques, events, and activites. The goal is to build a thriving community of ocean enthusiasts!</p>
<hr className="mt-[50px] px-[100px] self-center border-(--border) "></hr>
</div>

<div className="px-[100px] flex flex-row gap-8">
<div className=" w-1/2 flex flex-col gap-8">
<h2 className="font-bold" style={{ color: 'var(--blue)', fontSize: 'var(--h2size)' }}>Get Started in 4 Easy Steps</h2>

{steps.map((step, index) => {
  return (
    <div key={index} className="relative group">
      <div className="py-[10px] absolute -left-[33px] md:-left-[41px] top-4 w-4 h-4 rounded-full bg-white order-4 border-[#9faeff]"></div>

      <div className="py-[10px] border-2 border-solid rounded-xl p-6 border-(--border) bg-white transition-all">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">
          Step {step.index || index + 1}
        </span>

        <h3 className="text-orange-400 font-bold text-xl mb-2">
          {step.title}
        </h3>

        <p className="text-(--text) text-sm leading-relaxed">
          {step.description}
        </p>
      </div>
    </div>
  )
})}
</div>
<div className="w-1/2 flex flex-col"><h2 className="font-bold" style={{ color: 'var(--blue)', fontSize: 'var(--h2size)' }}>What Do You Get from Signing Up?</h2>
<div className="px-[30px]">
<li style={{ color: 'var(--text', fontSize: 'var(--parSize)'}}>
  Full Access to Curriculum</li>
  <li style={{ color: 'var(--text', fontSize: 'var(--parSize)'}}>
  Monthly Meetings and Trainings with Other Oceanograpy Chapter Leaders</li>
  <li style={{ color: 'var(--text', fontSize: 'var(--parSize)'}}>
  Periodic In-Person Volunteer Opportunities</li>
  <li style={{ color: 'var(--text', fontSize: 'var(--parSize)'}}>
  A Community of Fellow Ocean Lovers</li>
  </div></div>
</div>
      </main>
      </div>
   )
}