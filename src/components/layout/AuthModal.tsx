import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Eye, EyeOff, CircleX, ChevronDown, CheckCircle2, RefreshCw } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "login" | "signup";
  setMode: (mode: "login" | "signup") => void;
}

export const AuthModal = ({ isOpen, onClose, mode, setMode }: AuthModalProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const LoginForm = () => (
    <div className="space-y-6">
      {/* Logo */}
      <div className="flex flex-col items-center gap-2 mb-10">
        <svg viewBox="0 0 32 32" className="h-12 w-12">
          <path d="M16 2 L30 16 L16 30 L2 16 Z M16 8 L24 16 L16 24 L8 16 Z" fill="#C9A33D" />
        </svg>
        <div className="flex flex-col items-center -space-y-1">
          <div className="font-black text-[11px] tracking-widest text-white uppercase">MEGA</div>
          <div className="font-black text-[11px] tracking-widest text-white uppercase">CASINO</div>
          <div className="font-black text-[11px] tracking-widest text-white uppercase">WORLD</div>
        </div>
      </div>

      <div className="bg-[#232a44] rounded-lg p-5 space-y-6 border border-white/5">
        <div className="space-y-2">
          <label className="text-white font-bold text-[13px] uppercase tracking-wide ml-1">Username</label>
          <div className="relative group">
            <input placeholder="4-16 Characters or Number" className="w-full bg-[#161b2e] border border-white/10 rounded px-4 py-3.5 text-[14px] text-white outline-none focus:border-casino-gold transition-colors placeholder:text-white/20" />
            <CircleX className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20 group-hover:text-white/40 cursor-pointer" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-white font-bold text-[13px] uppercase tracking-wide ml-1">Password</label>
          <div className="relative group">
            <input type={showPassword ? "text" : "password"} placeholder="6-20 characters and numbers" className="w-full bg-[#161b2e] border border-white/10 rounded px-4 py-3.5 text-[14px] text-white outline-none focus:border-casino-gold transition-colors placeholder:text-white/20" />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
              <CircleX className="h-4 w-4 text-white/20 group-hover:text-white/40 cursor-pointer" />
              <button onClick={() => setShowPassword(!showPassword)} className="text-white/20 hover:text-white/40">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <div className="flex justify-end pt-1">
            <button className="text-casino-gold text-[12px] font-bold border border-casino-gold/30 px-2 py-0.5 rounded hover:bg-casino-gold/10 transition-all">Forgot password?</button>
          </div>
        </div>
      </div>

      <button className="w-full mt-2 py-4 bg-[#2d3658] text-white/40 font-bold text-lg rounded-md hover:bg-casino-gold hover:text-black transition-all shadow-lg uppercase tracking-widest">Login</button>
    </div>
  );

  const SignupForm = () => (
    <div className="space-y-4">
      {/* Currency */}
      <div className="bg-[#232a44] rounded-lg p-5 border border-white/5 space-y-2">
        <label className="text-white font-bold text-[13px] uppercase tracking-wide ml-1">Choose currency</label>
        <div className="relative cursor-pointer">
          <div className="w-full bg-[#161b2e] border border-white/10 rounded px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-4 w-6 bg-red-600 rounded-sm relative overflow-hidden flex items-center justify-center p-0.5">
                <div className="h-2 w-2 bg-green-500 rounded-full" />
              </div>
              <span className="text-white font-bold text-[14px]">BDT</span>
            </div>
            <ChevronDown className="h-4 w-4 text-white/40" />
          </div>
        </div>
      </div>

      {/* Account Info */}
      <div className="bg-[#232a44] rounded-lg p-5 border border-white/5 space-y-5">
        <div className="space-y-2">
          <label className="text-white font-bold text-[13px] uppercase tracking-wide ml-1">Username</label>
          <div className="relative group">
            <input placeholder="4-16 Characters or Number" className="w-full bg-[#161b2e] border border-white/10 rounded px-4 py-3.5 text-[14px] text-white outline-none focus:border-casino-gold transition-colors placeholder:text-white/20" />
            <CircleX className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20 group-hover:text-white/40 cursor-pointer" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-white font-bold text-[13px] uppercase tracking-wide ml-1">Password</label>
          <div className="relative group">
            <input type={showPassword ? "text" : "password"} placeholder="6-20 characters and numbers" className="w-full bg-[#161b2e] border border-white/10 rounded px-4 py-3.5 text-[14px] text-white outline-none focus:border-casino-gold transition-colors placeholder:text-white/20" />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
              <CircleX className="h-4 w-4 text-white/20 group-hover:text-white/40 cursor-pointer" />
              <button onClick={() => setShowPassword(!showPassword)} className="text-white/20 hover:text-white/40">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          {/* Validation Rules */}
          <div className="space-y-1.5 pt-2 ml-1">
            {["Between 6~20 characters.", "At least one alphabet.", "At least one number. (Special character, symbols are allowed)"].map((rule, i) => (
              <div key={i} className="flex items-start gap-2 text-[11px] text-white/40 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>{rule}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="bg-[#232a44] rounded-lg p-5 border border-white/5 space-y-5">
        <div className="space-y-2">
          <label className="text-white font-bold text-[13px] uppercase tracking-wide ml-1">Phone Number</label>
          <div className="flex gap-2">
            <div className="w-28 bg-[#161b2e] border border-white/10 rounded px-3 py-3.5 flex items-center gap-2">
              <div className="h-4 w-6 bg-red-600 rounded-sm flex items-center justify-center p-0.5"><div className="h-2 w-2 bg-green-500 rounded-full" /></div>
              <span className="text-white font-bold text-[14px]">+880</span>
            </div>
            <div className="flex-1 relative group">
              <input placeholder="Enter your phone nu" className="w-full bg-[#161b2e] border border-white/10 rounded px-4 py-3.5 text-[14px] text-white outline-none focus:border-casino-gold transition-colors placeholder:text-white/20" />
              <CircleX className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20 group-hover:text-white/40 cursor-pointer" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-white font-bold text-[13px] uppercase tracking-wide ml-1">Verification Code</label>
          <div className="flex gap-2">
            <input placeholder="Enter 4 Digit Code" className="flex-1 bg-[#161b2e] border border-white/10 rounded px-4 py-3.5 text-[14px] text-white outline-none focus:border-casino-gold transition-colors placeholder:text-white/20" />
            <div className="flex items-center gap-2">
              <div className="bg-white px-4 py-2 rounded text-black font-black italic tracking-widest text-lg select-none">2050</div>
              <button className="h-10 w-10 bg-[#161b2e] border border-white/10 rounded flex items-center justify-center text-white/40 hover:text-white transition-all">
                <RefreshCw className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <button className="w-full mt-2 py-4 bg-[#2d3658] text-white/40 font-bold text-lg rounded-md hover:bg-casino-gold hover:text-black transition-all shadow-lg uppercase tracking-widest">Submit</button>
    </div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-100 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-[420px] bg-[#161b2e] rounded-lg overflow-hidden shadow-2xl border border-white/5 flex flex-col max-h-[90vh]">
            <div className="bg-casino-gold h-14 shrink-0 flex items-center justify-between px-6">
              <div className="w-6" />
              <h2 className="text-white font-bold text-lg uppercase tracking-wide">{mode === "login" ? "Login" : "Sign up"}</h2>
              <button onClick={onClose} className="text-white hover:rotate-90 transition-transform"><X className="h-6 w-6" /></button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-6 md:p-8">
              {mode === "login" ? <LoginForm /> : <SignupForm />}

              <div className="mt-8 text-center pb-2">
                <p className="text-[13px] font-bold text-white">
                  {mode === "login" ? "Do not have an account?" : "Already have an account?"}{" "}
                  <button onClick={() => setMode(mode === "login" ? "signup" : "login")} className="text-casino-gold hover:underline underline-offset-4 ml-1">
                    {mode === "login" ? "Sign up" : "Login"}
                  </button>
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
