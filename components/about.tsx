"use client";

import React from "react";

export default function About() {
    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
             
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
            <section className="bg-black text-white flex flex-col md:flex-row items-center justify-center gap-10 max-md:px-4 py-16">
                <div className="relative shadow-2xl shadow-white/10 rounded-2xl overflow-hidden shrink-0">
                    <img className="max-w-md w-full object-cover rounded-2xl"
                        src="./yiknu.jpg"
                        alt="" />
                    <div className="flex items-center gap-1 max-w-72 absolute bottom-8 left-8 bg-black/80 backdrop-blur-sm border border-white/10 p-4 rounded-xl">

                        <p className="text-sm font-medium text-white">Yiknubeh Hailemichael(Founder & CEO)</p>
                    </div>
                </div>
                <div className="text-sm text-white/80 max-w-lg">
                    <h1 className="text-xl uppercase font-semibold text-white">About the Founder</h1>
                    <div className="w-24 h-[3px] rounded-full bg-gradient-to-r from-indigo-600 to-[#8A7DFF]"></div>
                    <p className="mt-8">I’m Yiknubeh Hailemichael, founder of 24 Technology and Business PLC and lead trainer at 24 Coding School. With a background in computer science and more than 10 years of experience in technology training, I am passionate about empowering young people with digital skills.</p>
                    <p className="mt-4">I am proud to be the first in Hawassa to introduce coding training for primary school students (Grade 2–8), opening new opportunities for kids to explore creativity, problem-solving, and innovation through technology..</p>
                    <p className="mt-4">For this pioneering idea, I was recognized as a winner of the “Reach for Change (R4C)” award, which honored the impact of my initiative in bringing coding education to children at an early age.</p>
                    <p className="mt-4">Today, through 24 Technology and Business PLC, I continue to expand this vision by training thousands of young coders and supporting businesses with digital solutions such as website development, social media management, and digital presence building.</p>
                    
                </div>
            </section>
        </>
    );
}