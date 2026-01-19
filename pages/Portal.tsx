import React, { useState } from 'react';
import Section from '../components/ui/Section';
import { User, Lock, ArrowRight, Book, Bell, GraduationCap } from 'lucide-react';

const Portal: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#F8F7EB] pt-28 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <header className="flex justify-between items-center mb-12">
            <div>
              <h1 className="text-3xl font-display font-bold text-[#1A1C20]">Welcome back, Nelson</h1>
              <p className="text-[#464645]">Computer Science • 400 Level</p>
            </div>
            <div className="w-12 h-12 bg-[#1A1C20] rounded-full flex items-center justify-center text-white">
              <User size={24} />
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Stats */}
            <Section className="bg-[#1A1C20] text-white p-8 rounded-2xl col-span-1 md:col-span-2 shadow-xl">
              <div className="flex justify-between items-start mb-8">
                <div>
                   <p className="text-[#ADA596] text-sm uppercase tracking-wider mb-1">Current CGPA</p>
                   <h2 className="text-5xl font-bold text-[#1E917D]">4.52</h2>
                </div>
                <div className="bg-white/10 p-2 rounded-lg">
                  <GraduationCap size={24} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                 <div>
                    <p className="text-xs text-[#ADA596]">Units Taken</p>
                    <p className="text-xl font-bold">18</p>
                 </div>
                 <div>
                    <p className="text-xs text-[#ADA596]">Semester</p>
                    <p className="text-xl font-bold">2nd</p>
                 </div>
                 <div>
                    <p className="text-xs text-[#ADA596]">Status</p>
                    <p className="text-xl font-bold text-[#1E917D]">Good</p>
                 </div>
              </div>
            </Section>

            {/* Notifications */}
            <Section delay={0.1} className="bg-white p-8 rounded-2xl border border-[#ADA596]/20">
              <div className="flex items-center space-x-2 mb-6">
                <Bell size={20} className="text-[#CD5B43]" />
                <h3 className="font-bold text-[#1A1C20]">Notices</h3>
              </div>
              <ul className="space-y-4">
                <li className="text-sm text-[#464645] border-b border-[#F8F7EB] pb-2">
                  <span className="text-[#1E917D] font-bold block text-xs mb-1">TODAY</span>
                  PHY 401 Class rescheduled to 2PM.
                </li>
                <li className="text-sm text-[#464645] border-b border-[#F8F7EB] pb-2">
                  <span className="text-[#CD5B43] font-bold block text-xs mb-1">YESTERDAY</span>
                  Course registration deadline extended.
                </li>
              </ul>
            </Section>

            {/* Courses */}
            <Section delay={0.2} className="bg-white p-8 rounded-2xl border border-[#ADA596]/20 col-span-1 md:col-span-3">
              <div className="flex items-center space-x-2 mb-6">
                <Book size={20} className="text-[#1E917D]" />
                <h3 className="font-bold text-[#1A1C20]">Current Courses</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                 {['Quantum Mechanics II', 'Solid State Physics', 'Research Methods', 'Statistical Analysis'].map((c, i) => (
                   <div key={i} className="p-4 bg-[#F8F7EB] rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                      <div className="w-8 h-8 rounded bg-[#1A1C20] text-white flex items-center justify-center text-xs font-bold mb-3">
                        CSC
                      </div>
                      <h4 className="font-bold text-[#1A1C20]">{c}</h4>
                      <p className="text-xs text-[#464645] mt-2">Dr. Instructor Name</p>
                   </div>
                 ))}
              </div>
            </Section>
          </div>
          <button onClick={() => setIsLoggedIn(false)} className="mt-8 text-sm text-[#CD5B43] font-bold hover:underline">Log Out</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F7EB] flex items-center justify-center p-6">
      <Section className="w-full max-w-md bg-white p-10 rounded-2xl shadow-xl border border-[#ADA596]/20">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-display font-bold text-[#1A1C20] mb-2">Student Portal</h1>
          <p className="text-[#464645] text-sm">Access your courses, results, and profile.</p>
        </div>

        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
          <div>
            <label className="block text-xs font-bold uppercase text-[#ADA596] mb-2">Matric Number</label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-[#ADA596]" size={18} />
              <input 
                type="text" 
                defaultValue="1804040..."
                className="w-full bg-[#F8F7EB] border border-transparent focus:border-[#1E917D] rounded-lg py-3 pl-10 pr-4 text-[#1A1C20] outline-none transition-colors"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-bold uppercase text-[#ADA596] mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-[#ADA596]" size={18} />
              <input 
                type="password" 
                defaultValue="password"
                className="w-full bg-[#F8F7EB] border border-transparent focus:border-[#1E917D] rounded-lg py-3 pl-10 pr-4 text-[#1A1C20] outline-none transition-colors"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-[#1A1C20] text-white font-bold py-4 rounded-lg flex items-center justify-center hover:bg-[#1E917D] transition-colors"
          >
            Access Dashboard <ArrowRight size={18} className="ml-2" />
          </button>
        </form>
        
        <div className="mt-6 text-center">
          <a href="#" className="text-xs text-[#CD5B43] hover:underline">Forgot Password?</a>
        </div>
      </Section>
    </div>
  );
};

export default Portal;