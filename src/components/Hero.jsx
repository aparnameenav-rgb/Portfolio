import React from "react";
import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";
import { useTypingEffect } from "../hooks/useTypingEffect";
import { portfolioData } from "../utils/portfolioData";

const GithubIcon = ({ size = 20, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ size = 20, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function Hero() {
  const { profile } = portfolioData;
  const typedRole = useTypingEffect(profile.roles);

  // Resume Download Handler
  const handleDownloadResume = () => {
    // Generate dummy PDF content for download testing
    const link = document.createElement("a");
    link.href = "data:application/pdf;base64,JVBERi0xLjQKJcOkw7zDtsOfCjEgMCBvYmoKPDwKICAvVHlwZSAvQ2F0YWxvZwogIC9QYWdlcyAyIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAogIC9VHlwZSAvUGFnZXMKICAvS2lkcyBbMyAwIFJdCiAgL0NvdW50IDEKPj4KZW5kb2JqCjMgMCBvYmoKPDwKICAvVHlwZSAvUGFnZQogIC9QYXJlbnQgMiAwIFIKICAvTWVkaWFCb3ggWzAgMCA1OTUgODQyXQogIC9Db250ZW50cyA0IDAgUgo+PgplbmRvYmoKNCAwIG9iago8PAogIC9MZW5ndGggNTYKPj4Kc3RyZWFtCkJUCi9GMSAxMiBUZgoxMDAgNzAwIFRkCihBbGV4IERldiBSZXN1bWUgLSBQb3J0Zm9saW8gRG93bmxvYWQpIFRqCkVUCmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDUKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDE5IDAwMDAwIG4gCjAwMDAwMDAwODUgMDAwMDAgbiAKMDAwMDAwMDE0NSAwMDAwMCBuIAowMDAwMDAwMjQ0IDAwMDAwIG4gCnRyYWlsZXIKPDwKICAvU2l6ZSA1CiAgL1Jvb3QgMSAwIFIKPj4Kc3RhcnR4cmVmCjM1MQolJUVPRgo=";
    link.download = "Alex_Dev_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
    >
      {/* Background glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-violet-500/10 dark:bg-violet-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center py-12 md:py-20">
          
          {/* Hero Left: Text Content */}
          <motion.div
            className="md:col-span-7 flex flex-col justify-center text-center md:text-left order-2 md:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold tracking-widest text-sm uppercase mb-3">
              Welcome to my space
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
              Hi, I'm <span className="text-gradient font-extrabold">{profile.name}</span>
            </h1>
            
            {/* Typing Container */}
            <div className="h-10 sm:h-12 mb-6">
              <p className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300">
                I am a{" "}
                <span className="text-indigo-600 dark:text-indigo-400 border-r-2 border-indigo-600 dark:border-indigo-400 pr-1 animate-pulse">
                  {typedRole}
                </span>
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl leading-relaxed">
              {profile.intro}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start mb-8">
              <a
                href="#contact"
                className="glow-btn inline-flex items-center px-6 py-3 rounded-full text-white font-medium bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-md shadow-indigo-500/25 transition-all duration-300 transform hover:-translate-y-0.5 group"
              >
                Hire Me
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <button
                onClick={handleDownloadResume}
                className="inline-flex items-center px-6 py-3 rounded-full font-medium text-slate-700 dark:text-white glass border border-slate-200/50 dark:border-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-900/50 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Download Resume
                <Download size={18} className="ml-2" />
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center md:justify-start gap-4">
              <span className="text-sm font-mono text-slate-400 dark:text-slate-500">Connect:</span>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full glass border border-slate-200/50 dark:border-slate-800/50 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-900/50 transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full glass border border-slate-200/50 dark:border-slate-800/50 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-900/50 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={20} />
              </a>
              <a
                href={profile.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full glass border border-slate-200/50 dark:border-slate-800/50 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-900/50 transition-colors"
                aria-label="Instagram Profile"
              >
                <InstagramIcon size={20} />
              </a>
            </div>
          </motion.div>

          {/* Hero Right: Profile Avatar Visualizer */}
          <motion.div
            className="md:col-span-5 flex justify-center order-1 md:order-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Outer Pulsing Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-500 via-indigo-500 to-cyan-400 rounded-full blur-2xl opacity-30 animate-pulse" />
              
              {/* Spinning Accent Border */}
              <motion.div
                className="absolute inset-1 rounded-full border-2 border-dashed border-indigo-500/50"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />

              {/* Avatar Frame */}
              <div className="absolute inset-4 rounded-full overflow-hidden border-4 border-slate-100 dark:border-slate-900 shadow-xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                {/* SVG Avatar instead of image placeholder for modern abstract layout */}
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full object-cover scale-110"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="50%" stopColor="#6366F1" />
                      <stop offset="100%" stopColor="#06B6D4" />
                    </linearGradient>
                  </defs>
                  <circle cx="50" cy="50" r="50" fill="url(#avatarGrad)" opacity="0.15" />
                  <path
                    d="M50 20C40 20 32 28 32 38C32 48 40 56 50 56C60 56 68 48 68 38C68 28 60 20 50 20Z"
                    fill="url(#avatarGrad)"
                  />
                  <path
                    d="M18 82C18 68 32 62 50 62C68 62 82 68 82 82V86H18V82Z"
                    fill="url(#avatarGrad)"
                  />
                </svg>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
