import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
export const AIChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "1",
      sender: "ai",
      text: "Hi! I'm AI-03, your omnipresent G A Hiresync assistant. I can guide you through our features, pricing, or solutions. What are you looking to solve today?",
      options: ["What is G A Hiresync?", "Show me Features", "How does BGV Sync work?", "Book a Demo"]
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);
  const handleOptionClick = (option) => {
    const userMsg = {
      id: Math.random().toString(),
      sender: "user",
      text: option
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);
    setTimeout(() => {
      let responseText = "";
      let responseOptions = [];
      switch (option) {
        case "What is G A Hiresync?":
          responseText = "G A Hiresync is a complete Recruitment Operating System. We connect recruitment vendor talent banks, client approval portals, panel calendars, and placement invoicing into one synchronized hub.";
          responseOptions = ["Tell me about Pricing", "Show me Features"];
          break;
        case "Show me Features":
          responseText = "We support 8 core capabilities: AI Agents Suite, Central Resume Bank, BGV Sync, Generative JDs, Interview Coordination, Candidate Portal, T&C Negotiations, and Replacement Credits.";
          responseOptions = ["How does BGV Sync work?", "Book a Demo"];
          break;
        case "How does BGV Sync work?":
          responseText = "BGV Sync allows verifications and credentials uploaded by a candidate in one recruitment vendor workspace to automatically sync with the shared client catalog, cutting background screening cycles by 80%.";
          responseOptions = ["What is G A Hiresync?", "Book a Demo"];
          break;
        case "Book a Demo":
          responseText = "Great! You can schedule a live 1-on-1 walkthrough with a recruitment vendor growth consultant on our Contact Us page. Would you like me to take you there?";
          responseOptions = ["Go to Contact Page", "Return to Main Menu"];
          break;
        case "Go to Contact Page":
          responseText = "Click the link below to visit our booking calendar: \n\n[Book a Demo Session](/contact-us)";
          responseOptions = ["Return to Main Menu"];
          break;
        case "Tell me about Pricing":
          responseText = "G A Hiresync charges a simple monthly seat fee for recruitment agencies. Organizations and client hiring managers get unlimited portal accounts completely free. Check out our Pricing page for more details!";
          responseOptions = ["Show me Features", "Book a Demo"];
          break;
        case "Return to Main Menu":
        default:
          responseText = "How else can I assist you today?";
          responseOptions = ["What is G A Hiresync?", "Show me Features", "How does BGV Sync work?", "Book a Demo"];
          break;
      }
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "ai",
          text: responseText,
          options: responseOptions
        }
      ]);
      setIsTyping(false);
    }, 1200);
  };
  return <div className="fixed bottom-6 right-6 z-[9999] font-sans"><AnimatePresence>{isOpen && <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 20, scale: 0.95 }}
    transition={{ duration: 0.15, ease: "easeOut" }}
    className="w-[360px] h-[500px] bg-white border border-neutral-200 shadow-2xl rounded-sm flex flex-col mb-4 overflow-hidden"
  >{
    /* Header */
  }<div className="bg-neutral-900 text-white p-4 flex items-center justify-between"><div className="flex items-center gap-2"><div className="w-8 h-8 bg-neutral-800 rounded-sm flex items-center justify-center border border-white/10"><Icon icon="solar:magic-stick-3-linear" className="text-lg text-white" /></div><div><h4 className="text-xs font-bold leading-tight">AI-03 Chatbot</h4><span className="text-xs text-emerald-400 font-bold flex items-center gap-1 font-mono"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full " />
                    ONLINE
                  </span></div></div><button
    onClick={() => setIsOpen(false)}
    className="text-neutral-400 hover:text-white transition-colors p-1"
    aria-label="Close chat"
  ><Icon icon="solar:close-square-linear" className="text-xl" /></button></div>{
    /* Chat Body */
  }<div className="flex-grow p-4 overflow-y-auto bg-neutral-50/50 space-y-4">{messages.map((msg) => <div
    key={msg.id}
    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
  ><div
    className={`max-w-[80%] p-3 rounded-sm text-xs leading-relaxed ${msg.sender === "user" ? "bg-neutral-900 text-white" : "bg-white border border-neutral-200 text-neutral-800 shadow-sm"}`}
  >{
    /* Render standard markdown link if present */
  }{msg.text.includes("[Book a Demo Session]") ? <div>
                        Great! You can schedule a live 1-on-1 walkthrough with an agency growth consultant on our Contact Us page:
                        <Link
    to="/contact-us"
    onClick={() => setIsOpen(false)}
    className="block mt-2 p-2 bg-neutral-900 text-white text-center rounded-sm font-semibold hover:bg-neutral-800 transition-colors"
  >
                          Book a Demo
                        </Link></div> : msg.text}{
    /* Quick Options */
  }{msg.options && msg.options.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5 pt-2 border-t border-neutral-100">{msg.options.map((opt) => <button
    key={opt}
    onClick={() => handleOptionClick(opt)}
    className="px-3 py-1 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 rounded-sm text-xs font-semibold text-neutral-700 transition-colors"
  >{opt}</button>)}</div>}</div></div>)}{isTyping && <div className="flex justify-start"><div className="bg-white border border-neutral-200 p-3 rounded-sm flex items-center gap-1.5 shadow-sm"><span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} /><span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} /><span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} /></div></div>}<div ref={messagesEndRef} /></div></motion.div>}</AnimatePresence>{
    /* Floating Toggle Button */
  }<motion.button
    onClick={() => setIsOpen(!isOpen)}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="w-14 h-14 bg-neutral-900 hover:bg-neutral-800 text-white rounded-full flex items-center justify-center shadow-2xl relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
    aria-label="Toggle chat widget"
  ><AnimatePresence initial={false} mode="wait">{isOpen ? <motion.div
    key="close"
    initial={{ rotate: -45, opacity: 0 }}
    animate={{ rotate: 0, opacity: 1 }}
    exit={{ rotate: 45, opacity: 0 }}
    transition={{ duration: 0.15 }}
  ><Icon icon="solar:close-circle-bold" width={24} height={24} className="text-2xl" /></motion.div> : <motion.div
    key="chat"
    initial={{ rotate: 45, opacity: 0 }}
    animate={{ rotate: 0, opacity: 1 }}
    exit={{ rotate: -45, opacity: 0 }}
    transition={{ duration: 0.15 }}
  ><Icon icon="solar:chat-square-like-bold" className="text-2xl" />{
    /* Pulsing notification badge */
  }<span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-neutral-900 rounded-full animate-ping" /><span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-neutral-900 rounded-full" /></motion.div>}</AnimatePresence></motion.button></div>;
};
