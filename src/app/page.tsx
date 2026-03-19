"use client";import { motion } from "framer-motion";import { ArrowRight } from "lucide-react";import Link from "next/link";
export default function HomePage(){return(<div className="min-h-screen bg-[#0A0A0A]">
  <section className="min-h-screen flex flex-col items-center justify-center px-4">
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="text-center max-w-lg">
      <h1 className="text-5xl font-black tracking-tight mb-4" style={{background:"linear-gradient(135deg,#EC4899,#8B5CF6,#3B82F6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>REAL TALK</h1>
      <p className="text-xl text-gray-400 mb-10">How are you, actually?</p>
      <Link href="/check-in" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-bold text-lg group" style={{background:"linear-gradient(135deg,#EC4899,#8B5CF6)"}}>Check In <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/></Link>
    </motion.div>
  </section>
  <section className="py-12 px-4 text-center space-y-3">
    <Link href="/mood-map" className="block glass rounded-xl p-4 max-w-xs mx-auto text-sm font-medium text-gray-400 hover:text-white transition-all">📊 Mood Map</Link>
    <Link href="/toolkit" className="block glass rounded-xl p-4 max-w-xs mx-auto text-sm font-medium text-gray-400 hover:text-white transition-all">🧰 Coping Toolkit</Link>
    <Link href="/sos" className="block glass rounded-xl p-4 max-w-xs mx-auto text-sm font-medium text-red-400 hover:text-red-300 transition-all" style={{borderColor:"rgba(239,68,68,0.2)"}}>🆘 I Need Help Right Now</Link>
  </section>
  <footer className="py-8 px-4 text-center"><p className="text-xs text-gray-600">A <a href="https://vilmureventures.com" className="text-gray-500">Vilmure Ventures</a> App — Zero Data</p></footer>
</div>);}
