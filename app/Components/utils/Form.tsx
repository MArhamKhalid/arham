"use client";
import React, { useState } from 'react';


type FormProps = {
  style: string;
};

const Form = ({ style }: FormProps) => {
      const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
      const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    
      const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
      };
    
      const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
    
        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          });
          // Inbox copy: best effort, email already sent upar
          await fetch("/api/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          }).catch(() => {});
    
          if (!res.ok) throw new Error("Failed to send");
    
          setStatus("success");
          setFormData({ name: "", email: "", subject: "", message: "" });
    
          setTimeout(() => setStatus("idle"), 3000);
        } catch (error) {
          setStatus("error");
          setTimeout(() => setStatus("idle"), 3000);
        }
      };

  return (
    <>
      <div className={`2xl:col-span-7 border border-[var(--foreground)]/20 bg-[var(--foreground)]/5 p-4 4xs:p-6 sm:p-8 5xl:p-12 rounded-3xl backdrop-blur-sm text-left`}>
        <form onSubmit={handleSubmit} className={`flex flex-col gap-y-5 4xs:gap-y-6 w-full border border-[var(--foreground)]/20 bg-[var(--background)]/80 p-5 4xs:p-6 md:p-10 5xl:p-12 rounded-3xl  ${style}`}>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 4xs:gap-6">
            <div className="flex flex-col gap-y-2">
              <label className="text-[10px] 4xs:text-xs uppercase tracking-wider opacity-70 font-Rationale">Your Name</label>
              <input 
                name="name" 
                placeholder="John Doe" 
                className="w-full bg-transparent border-b border-[var(--foreground)]/30 focus:border-[var(--foreground)] outline-none py-2.5 4xs:py-3 text-xs 4xs:text-sm md:text-base transition-colors" 
                type="text" 
                value={formData.name} 
                onChange={handleChange} 
                required
              />
            </div>
            <div className="flex flex-col gap-y-2">
              <label className="text-[10px] 4xs:text-xs uppercase tracking-wider opacity-70 font-Rationale">Your Email</label>
              <input 
                name="email" 
                placeholder="john@example.com" 
                className="w-full bg-transparent border-b border-[var(--foreground)]/30 focus:border-[var(--foreground)] outline-none py-2.5 4xs:py-3 text-xs 4xs:text-sm md:text-base transition-colors" 
                type="email" 
                value={formData.email} 
                onChange={handleChange} 
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-y-2">
            <label className="text-[10px] 4xs:text-xs uppercase tracking-wider opacity-70 font-Rationale">Subject</label>
            <input 
              name="subject" 
              placeholder="Project Inquiry" 
              className="w-full bg-transparent border-b border-[var(--foreground)]/30 focus:border-[var(--foreground)] outline-none py-2.5 4xs:py-3 text-xs 4xs:text-sm md:text-base transition-colors" 
              type="text" 
              value={formData.subject} 
              onChange={handleChange} 
              required
            />
          </div>

          <div className="flex flex-col gap-y-2">
            <label className="text-[10px] 4xs:text-xs uppercase tracking-wider opacity-70 font-Rationale">Message</label>
            <textarea 
              name="message" 
              placeholder="Tell me about your project..." 
              rows={4}
              className="w-full bg-transparent border-b border-[var(--foreground)]/30 focus:border-[var(--foreground)] outline-none py-2.5 4xs:py-3 text-xs 4xs:text-sm md:text-base resize-none scrollbar-none transition-colors" 
              value={formData.message} 
              onChange={handleChange} 
              required
            ></textarea>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={status === "loading" || status === "success"} 
            className={`w-full md:w-max min-w-[140px] 4xs:min-w-[160px] px-6 4xs:px-8 py-3 4xs:py-4 text-xs 4xs:text-sm md:text-base font-NeveraRegular font-bold rounded-2xl cursor-pointer transition-all duration-300 flex items-center justify-center gap-x-2 mt-2 ${
              status === "success" 
                ? "bg-green-600 text-white cursor-default scale-100" 
                : status === "error"
                ? "bg-red-600 text-white"
                : "bg-[var(--foreground)] text-[var(--background)] hover:opacity-90 active:scale-95"
            } disabled:opacity-80`}
          >
            {status === "loading" && (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-[var(--background)]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Sending...</span>
              </>
            )}

            {status === "success" && (
              <>
                <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Sent Successfully!</span>
              </>
            )}

            {status === "error" && (
              <span>Failed! Try Again</span>
            )}

            {status === "idle" && (
              <span>Send Message</span>
            )}
          </button>

        </form>
      </div>
    </>
  );
};

export default Form;