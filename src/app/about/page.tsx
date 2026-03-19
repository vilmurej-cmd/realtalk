"use client";import { motion } from "framer-motion";import { ArrowLeft } from "lucide-react";import Link from "next/link";
export default function AboutPage(){return(<div className="min-h-screen bg-[#0A0A0A]"><div className="max-w-lg mx-auto px-4 py-6">
  <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-8"><ArrowLeft size={16}/>Back</Link>
  <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-center space-y-6">
    <h1 className="text-3xl font-black" style={{background:"linear-gradient(135deg,#EC4899,#8B5CF6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>REAL TALK</h1>
    <p className="text-gray-400">How are you, actually? A 2-minute daily check-in. Not clinical. Not cringe. Just real.</p>
    <div className="glass rounded-xl p-5 text-left space-y-2"><p className="font-bold" style={{color:"#22C55E"}}>✓ SOS resources always free</p><p className="font-bold" style={{color:"#22C55E"}}>✓ Zero data collection</p></div>
    <p className="text-xs text-gray-500">Built by <a href="https://vilmureventures.com" className="text-gray-400">Vilmure Ventures</a></p>
  </motion.div>
</div></div>);}
