import React, { useState, useRef } from "react";
import { motion } from "motion/react";

interface UploadZipProps {
  onFileProcessed: (file: File) => void;
}

export const UploadZip = ({ onFileProcessed }: UploadZipProps) => {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileProcessed(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onFileProcessed(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] w-full max-w-4xl mx-auto px-4 relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-8xl font-display font-black mb-6 tracking-tight text-white leading-tight drop-shadow-2xl">
          Uncover Your <br/>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-violet-400 to-indigo-500">Chat Universe</span>
        </h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-xl text-slate-400 font-medium max-w-2xl mx-auto mt-8"
        >
          Upload your exported WhatsApp chat archive to reveal hidden patterns, personality insights, and deep relationship analytics.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full relative transition-all duration-700 transform ${dragActive ? 'scale-[1.02] shadow-[0_0_50px_color-mix(in_srgb,var(--color-purple-500)_20%,transparent)]' : 'scale-100'} rounded-[2.5rem]`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div 
          className={`liquid-glass cursor-pointer min-h-[320px] flex flex-col items-center justify-center p-12 overflow-hidden relative group`}
          onClick={() => inputRef.current?.click()}
        >
          {/* Subtle glowing ring on hover */}
          <div className="absolute inset-0 border-[3px] border-transparent rounded-[2.5rem] group-hover:border-white/10 transition-colors duration-500 pointer-events-none"></div>
          
          <input
            ref={inputRef}
            type="file"
            accept=".zip,application/zip"
            className="hidden"
            onChange={handleChange}
          />
          
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center space-y-8 z-10"
            >
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 10 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
                className="w-28 h-28 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors shadow-xl backdrop-blur-md"
              >
                <svg className="w-12 h-12 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </motion.div>
              <div className="text-center">
                <p className="text-3xl font-display font-bold text-white tracking-wide">
                  Drop your .zip file here
                </p>
                <p className="mt-3 text-slate-400 font-medium text-lg">
                  or <span className="text-purple-500 group-hover:text-purple-400 transition-colors underline decoration-purple-500/30 underline-offset-4">click to browse</span>
                </p>
              </div>
            </motion.div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="mt-16 text-center text-sm font-medium text-slate-500/80 max-w-lg mx-auto"
      >
        <p>100% Private. Analyzed securely in your browser. Only metadata is utilized to build your report.</p>
      </motion.div>
    </div>
  );
};
