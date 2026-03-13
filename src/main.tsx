import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
import React, { useState, useEffect, useRef } from 'react'; import { Sprout, Camera, MessageSquare, BookOpen, Users, MapPin, ThermometerSun, Calendar, ChevronRight, ChevronLeft, Upload, Send, Leaf, Bug, Droplets, CheckCircle2, Circle, AlertTriangle, Activity, Mic } from 'lucide-react';

// --- API Configuration & Utility --- const apiKey = ""; // Automatically injected by the environment

const callGemini = async (prompt, systemInstruction, imageBase64 = null) => { const url = https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey};

const payload = { contents: [ { role: "user", parts: [ { text: prompt }, ...(imageBase64 ? [{ inlineData: { mimeType: "image/jpeg", // Assuming jpeg for simplicity, adjust if needed data: imageBase64.split(',')[1] // Remove data:image/jpeg;base64, prefix } }] : []) ] } ], systemInstruction: { parts: [{ text: systemInstruction }] } };

const delays = [1000, 2000, 4000, 8000, 16000];

for (let i = 0; i < 5; i++) { try { const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  if (!response.ok) throw new Error(HTTP ${response.status});     const data = await response.json();     return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";   } catch (error) {     if (i === 4) {       console.error("Gemini API Error after retries:", error);       return "I'm having trouble connecting right now. Please check your connection and try again later.";     }     await new Promise(res => setTimeout(res, delays[i]));   }   
} };

// Formats simple markdown-like text (bolding and line breaks) const formatAIResponse = (text) => { if (!text) return null; return text.split('\n').map((line, i) => { // Handle simple bolding text const parts = line.split(/(.*?)/g); return (
{parts.map((part, j) => { if (part.startsWith('') && part.endsWith('')) { return {part.slice(2, -2)}; } return part; })}
); }); };

// --- Mock Data --- const communityAlerts = [ { id: 1, type: 'Pest', crop: 'Maize', issue: 'Fall Armyworm Infestation', distance: '2km away', reports: 5, date: 'Today' }, { id: 2, type: 'Disease', crop: 'Cassava', issue: 'Cassava Mosaic Disease', distance: '5km away', reports: 3, date: 'Yesterday' }, { id: 3, type: 'Weather', crop: 'All', issue: 'Heavy rains expected this weekend', distance: 'Regional', reports: 12, date: '2 days ago' }, ];

const generateLearningProgram = () => { const days = []; const coreTopics = [ { title: "Know Your Soil", desc: "Understanding soil types and testing basic pH.", task: "Take a handful of your soil, wet it, and try to form a ball to test its texture." }, { title: "Clearing the Land", desc: "Best practices for clearing land without destroying soil nutrients.", task: "Avoid burning bushes. Try slashing and leaving the residue as mulch." }, { title: "Choosing the Right Seeds", desc: "How to select healthy, high-yielding seeds.", task: "Sort your seeds today. Remove any that are cracked, discolored, or unusually small." }, { title: "Spacing and Planting", desc: "Why proper spacing increases crop yield.", task: "Measure the recommended spacing for your specific crop using a simple stick." }, { title: "Watering Basics", desc: "When and how much to water your crops.", task: "Check your soil moisture by digging 2 inches deep. If it's dry, it's time to water." }, { title: "Making Organic Compost", desc: "Creating free fertilizer from farm waste.", task: "Start a compost heap today using dried leaves, food scraps, and animal manure." }, { title: "Identifying Common Pests", desc: "Early signs of pest attacks.", task: "Walk through your farm and check the underside of leaves for eggs or small insects." }, { title: "Natural Pest Control", desc: "Using neem oil and ash to repel pests.", task: "Sprinkle wood ash around the base of young plants to deter crawling insects." }, { title: "Weeding Strategies", desc: "How weeds steal nutrients and how to control them.", task: "Spend 30 minutes hand-weeding the most overgrown section of your farm." }, { title: "Harvesting at the Right Time", desc: "Signs that your crop is ready for harvest.", task: "Identify one crop that is nearing harvest and check it against the maturity signs." } ];

for (let i = 1; i <= 40; i++) { const topic = coreTopics[(i - 1) % coreTopics.length]; days.push({ day: i, title: Day ${i}: ${topic.title}, description: topic.desc, task: topic.task, completed: false }); } return days; };

// --- Main Application Component --- export default function App() { const [activeTab, setActiveTab] = useState('home');

return (

{/* Header */}  {activeTab !== 'home' && ( <button onClick={() => setActiveTab('home')} className="mr-3 p-1 hover:bg-emerald-700 rounded-full transition">   )}

AgriV

   {/* Main Content Area */}       <main className="flex-1 overflow-y-auto pb-20">         {activeTab === 'home' && <HomeView setActiveTab={setActiveTab} />}         {activeTab === 'assistant' && <AssistantView />}         {activeTab === 'doctor' && <CropDoctorView />}         {activeTab === 'learning' && <LearningView />}         {activeTab === 'community' && <CommunityView />}         {activeTab === 'soil' && <SoilHealthView />}         {activeTab === 'seasonal' && <SeasonalView />}       </main>        {/* Bottom Navigation */}       <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-200 flex justify-around p-2 pb-4 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-10">         <NavBtn icon={<Sprout />} label="Home" active={activeTab === 'home'} onClick={() => setActiveTab('home')} />         <NavBtn icon={<MessageSquare />} label="Ask AI" active={activeTab === 'assistant'} onClick={() => setActiveTab('assistant')} />         <NavBtn icon={<Camera />} label="Doctor" active={activeTab === 'doctor'} onClick={() => setActiveTab('doctor')} />         <NavBtn icon={<BookOpen />} label="Learn" active={activeTab === 'learning'} onClick={() => setActiveTab('learning')} />       </nav>     </div>   </div>  
); }

// --- Navigation Button --- const NavBtn = ({ icon, label, active, onClick }) => ( <button onClick={onClick} className={flex flex-col items-center justify-center w-16 h-14 rounded-xl transition-colors ${active ? 'text-emerald-600' : 'text-gray-500 hover:text-emerald-500'}}

<div className={${active ? 'bg-emerald-50 p-1.5 rounded-full' : ''}}>     {React.cloneElement(icon, { size: active ? 22 : 20, strokeWidth: active ? 2.5 : 2 })}   </div>   <span className={text-[10px] mt-1 ${active ? 'font-bold' : 'font-medium'}}>{label}</span>         );
// --- Home View --- const HomeView = ({ setActiveTab }) => { return (
{/* Welcome Banner */}

Hello, Farmer! 👋

How can AgriV help your farm today?
   <div className="bg-white/20 rounded-xl p-3 flex items-center justify-between backdrop-blur-sm">         <div className="flex items-center gap-2">           <AlertTriangle size={18} className="text-yellow-300" />           <span className="text-sm font-medium">Armyworm alert in your area</span>         </div>         <button onClick={() => setActiveTab('community')} className="text-xs bg-white text-emerald-700 px-3 py-1 rounded-full font-bold">View</button>       </div>     </div>      {/* Grid Menu */}     <div className="grid grid-cols-2 gap-4">       <HomeCard icon={<MessageSquare />} title="Ask AI Assistant" desc="Get farming advice" color="bg-blue-50 text-blue-600" onClick={() => setActiveTab('assistant')} />       <HomeCard icon={<Camera />} title="Crop Doctor" desc="Diagnose plant diseases" color="bg-rose-50 text-rose-600" onClick={() => setActiveTab('doctor')} />       <HomeCard icon={<BookOpen />} title="40-Day Learning" desc="Daily farming lessons" color="bg-purple-50 text-purple-600" onClick={() => setActiveTab('learning')} />       <HomeCard icon={<Users />} title="Community Alerts" desc="Local farm reports" color="bg-orange-50 text-orange-600" onClick={() => setActiveTab('community')} />       <HomeCard icon={<Activity />} title="Soil Health Coach" desc="Check your soil" color="bg-amber-50 text-amber-600" onClick={() => setActiveTab('soil')} />       <HomeCard icon={<Calendar />} title="Seasonal Coach" desc="Plan your planting" color="bg-cyan-50 text-cyan-600" onClick={() => setActiveTab('seasonal')} />     </div>   </div>  
); };

const HomeCard = ({ icon, title, desc, color, onClick }) => (  <div className={p-3 rounded-full mb-3 ${color}}> {React.cloneElement(icon, { size: 28 })}

{title}

{desc}
);

// --- AI Assistant View --- const AssistantView = () => { const [messages, setMessages] = useState([ { role: 'ai', text: "Hello! I am your AI Farming Assistant. You can ask me about crops, pests, fertilizers, or anything about farming. How can I help you today?" } ]); const [input, setInput] = useState(''); const [isLoading, setIsLoading] = useState(false); const messagesEndRef = useRef(null);

const scrollToBottom = () => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); };

useEffect(() => { scrollToBottom(); }, [messages]);

const handleSend = async () => { if (!input.trim()) return;
const userMsg = { role: 'user', text: input };   setMessages(prev => [...prev, userMsg]);   setInput('');   setIsLoading(true);    const systemPrompt = "You are a helpful, encouraging, and knowledgeable AI Farming Assistant for smallholder farmers. Use simple, clear, and practical language. Avoid complex scientific jargon. Assume the user has limited resources. Provide actionable step-by-step advice.";   const response = await callGemini(userMsg.text, systemPrompt);      setMessages(prev => [...prev, { role: 'ai', text: response }]);   setIsLoading(false);   
};

return (

AI Farming Assistant

Ask questions, get simple farming advice.

  <div className="flex-1 overflow-y-auto p-4 space-y-4">       {messages.map((msg, idx) => (         <div key={idx} className={flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}}>           <div className={max-w-[85%] rounded-2xl p-3 shadow-sm ${msg.role === 'user' ? 'bg-emerald-600 text-white rounded-br-none' : 'bg-white border border-gray-100 text-gray-800 rounded-bl-none'}}>             {msg.role === 'ai' ? formatAIResponse(msg.text) : <p>{msg.text}</p>}           </div>         </div>       ))}       {isLoading && (         <div className="flex justify-start">           <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-none p-4 shadow-sm flex items-center gap-2">             <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce"></div>             <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>             <div className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>           </div>         </div>       )}       <div ref={messagesEndRef} />     </div>      <div className="p-3 bg-white border-t border-gray-200 flex gap-2 items-center">       <button className="p-3 text-gray-400 hover:text-emerald-600 transition bg-gray-100 rounded-full">         <Mic size={20} />       </button>       <input          type="text"          placeholder="Type your farming question..."          className="flex-1 bg-gray-100 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"         value={input}         onChange={(e) => setInput(e.target.value)}         onKeyPress={(e) => e.key === 'Enter' && handleSend()}       />       <button          onClick={handleSend}         disabled={isLoading || !input.trim()}         className="p-3 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 disabled:opacity-50 transition shadow-sm"       >         <Send size={20} className="ml-0.5" />       </button>     </div>   </div>   
); };

// --- Crop Doctor View --- const CropDoctorView = () => { const [image, setImage] = useState(null); const [isAnalyzing, setIsAnalyzing] = useState(false); const [result, setResult] = useState(null); const fileInputRef = useRef(null);

const handleImageUpload = (e) => { const file = e.target.files[0]; if (file) { const reader = new FileReader(); reader.onloadend = () => { setImage(reader.result); setResult(null); }; reader.readAsDataURL(file); } };

const analyzeImage = async () => { if (!image) return; setIsAnalyzing(true);
const systemPrompt = "You are an expert agricultural botanist and plant pathologist. Analyze the provided image of a crop/plant. 1. Identify the crop if possible. 2. Identify any visible diseases, pest damage, or nutrient deficiencies. 3. Provide a simple, practical treatment recommendation and prevention tip suitable for a smallholder farmer with limited resources. Format with clear headings.";   const response = await callGemini("What is wrong with this plant and how do I treat it?", systemPrompt, image);      setResult(response);   setIsAnalyzing(false);   
};

return (

Crop Doctor

Take a photo of a sick plant to get a diagnosis and treatment plan.

 {!image ? (       <div          onClick={() => fileInputRef.current?.click()}         className="border-2 border-dashed border-rose-300 bg-rose-50 rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer hover:bg-rose-100 transition min-h-[300px]"       >         <div className="bg-white p-4 rounded-full shadow-sm mb-4">           <Upload size={32} className="text-rose-500" />         </div>         <p className="font-bold text-gray-800 mb-1">Upload Plant Photo</p>         <p className="text-sm text-gray-500 text-center">Tap here to open your camera or gallery.</p>       </div>     ) : (       <div className="space-y-4">         <div className="relative rounded-2xl overflow-hidden shadow-md">           <img src={image} alt="Crop" className="w-full h-64 object-cover" />           <button              onClick={() => { setImage(null); setResult(null); }}             className="absolute top-2 right-2 bg-black/50 text-white px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm"           >             Change Photo           </button>         </div>          {!result && !isAnalyzing && (           <button              onClick={analyzeImage}             className="w-full bg-rose-600 text-white font-bold text-lg py-4 rounded-xl shadow-md hover:bg-rose-700 transition flex items-center justify-center gap-2"           >             <Activity size={24} /> Analyze Image           </button>         )}          {isAnalyzing && (           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center space-y-3">             <div className="animate-spin text-rose-500 mx-auto w-8 h-8">               <Activity size={32} />             </div>             <p className="font-medium text-gray-600">The Crop Doctor is analyzing your plant...</p>           </div>         )}          {result && (           <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-200">             <h3 className="font-bold text-lg text-gray-900 mb-3 border-b pb-2 flex items-center gap-2">               <CheckCircle2 className="text-emerald-500" size={20} /> Diagnosis Result             </h3>             <div className="text-sm text-gray-700">               {formatAIResponse(result)}             </div>           </div>         )}       </div>     )}          <input        type="file"        accept="image/*"        capture="environment"        ref={fileInputRef}        onChange={handleImageUpload}        className="hidden"      />   </div>  
); };

// --- Learning Program View --- const LearningView = () => { const [program] = useState(generateLearningProgram()); const [expandedDay, setExpandedDay] = useState(1); const [completedDays, setCompletedDays] = useState([1]);

const toggleDay = (day) => { setExpandedDay(expandedDay === day ? null : day); };

const toggleComplete = (e, day) => { e.stopPropagation(); if (completedDays.includes(day)) { setCompletedDays(completedDays.filter(d => d !== day)); } else { setCompletedDays([...completedDays, day]); // Auto expand next day if (expandedDay === day) setExpandedDay(day + 1); } };

const progress = Math.round((completedDays.length / 40) * 100);

return (

40-Day Smart Farming

One short lesson a day to improve your yield.
   <div className="mt-4 bg-purple-800/50 rounded-full p-1 flex items-center gap-3">         <div className="flex-1 bg-purple-900/50 rounded-full h-2.5 ml-2">           <div className="bg-green-400 h-2.5 rounded-full transition-all duration-500" style={{ width:${progress}% }}></div>         </div>         <span className="text-xs font-bold mr-3">{progress}%</span>       </div>     </div>      <div className="p-4 space-y-3">       {program.map((item) => {         const isExpanded = expandedDay === item.day;         const isCompleted = completedDays.includes(item.day);                  return (           <div key={item.day} className={bg-white rounded-xl shadow-sm border transition-all ${isExpanded ? 'border-purple-300 shadow-md' : 'border-gray-100'}}>             <div                className="p-4 flex items-center justify-between cursor-pointer"               onClick={() => toggleDay(item.day)}             >               <div className="flex items-center gap-3">                 <button onClick={(e) => toggleComplete(e, item.day)}>                   {isCompleted ? (                     <CheckCircle2 className="text-green-500" size={24} />                   ) : (                     <Circle className="text-gray-300" size={24} />                   )}                 </button>                 <h3 className={font-semibold ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-800'}}>                   {item.title}                 </h3>               </div>               {isExpanded ? <ChevronLeft size={20} className="text-gray-400 -rotate-90" /> : <ChevronRight size={20} className="text-gray-400" />}             </div>                          {isExpanded && (               <div className="px-4 pb-4 pt-1 border-t border-gray-50">                 <p className="text-sm text-gray-600 mb-3">{item.description}</p>                 <div className="bg-purple-50 p-3 rounded-lg border border-purple-100">                   <p className="text-xs font-bold text-purple-800 uppercase mb-1 flex items-center gap-1"><Sprout size={14}/> Today's Task</p>                   <p className="text-sm text-purple-900">{item.task}</p>                 </div>                 {!isCompleted && (                   <button                      onClick={(e) => toggleComplete(e, item.day)}                     className="mt-3 w-full bg-purple-100 text-purple-700 font-bold py-2 rounded-lg text-sm hover:bg-purple-200 transition"                   >                     Mark as Completed                   </button>                 )}               </div>             )}           </div>         );       })}     </div>   </div>   
); };

// --- Community Alerts View --- const CommunityView = () => { return (

Neighbour Alerts

See what's happening on nearby farms.

  <button className="w-full bg-white border-2 border-orange-500 text-orange-600 font-bold py-3 rounded-xl shadow-sm hover:bg-orange-50 transition flex items-center justify-center gap-2">       <AlertTriangle size={20} /> Report an Issue on Your Farm     </button>      <div className="mt-6 space-y-4">       <h3 className="font-bold text-gray-800 px-1">Recent Reports Near You</h3>       {communityAlerts.map((alert) => (         <div key={alert.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4">           <div className={p-3 rounded-full h-fit ${alert.type === 'Pest' ? 'bg-red-100 text-red-600' : alert.type === 'Disease' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}}>             {alert.type === 'Pest' ? <Bug size={24} /> : alert.type === 'Disease' ? <Leaf size={24} /> : <Droplets size={24} />}           </div>           <div className="flex-1">             <div className="flex justify-between items-start mb-1">               <h4 className="font-bold text-gray-900">{alert.issue}</h4>               <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{alert.date}</span>             </div>             <p className="text-sm text-gray-600 mb-2">Crop Affected: <span className="font-medium text-gray-800">{alert.crop}</span></p>             <div className="flex items-center gap-4 text-xs text-gray-500">               <span className="flex items-center gap-1"><MapPin size={12}/> {alert.distance}</span>               <span className="flex items-center gap-1"><Users size={12}/> {alert.reports} farmers reported</span>             </div>           </div>         </div>       ))}     </div>   </div>   
); };

// --- Soil Health Coach View --- const SoilHealthView = () => { const [step, setStep] = useState(1); const [formData, setFormData] = useState({ color: 'Dark Brown/Black', texture: 'Loamy (holds shape slightly)', drainage: 'Good (drains quickly)', history: 'Same crop for years' }); const [result, setResult] = useState(null); const [isLoading, setIsLoading] = useState(false);

const analyzeSoil = async () => { setIsLoading(true); const prompt = Based on these soil characteristics from a smallholder farm:    Color: ${formData.color},    Texture: ${formData.texture},    Drainage: ${formData.drainage},    Farming History: ${formData.history}.    Give a simple soil health score out of 10. Explain what this means simply. Then provide 3 highly practical, low-cost steps to improve this soil.;
const systemPrompt = "You are a soil health expert helping smallholder farmers. Keep advice extremely simple, practical, and low-cost (e.g., composting, mulching, crop rotation). Format with bold headers.";      const response = await callGemini(prompt, systemPrompt);   setResult(response);   setIsLoading(false);   
};

return (

Soil Health Coach

Answer 4 quick questions to evaluate your soil.

 {!result ? (       <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">                  <div>           <label className="block text-sm font-bold text-gray-700 mb-1">1. What color is your soil mostly?</label>           <select              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-800 focus:ring-2 focus:ring-amber-500 outline-none"             value={formData.color}             onChange={(e) => setFormData({...formData, color: e.target.value})}           >             <option>Dark Brown/Black</option>             <option>Reddish/Yellow</option>             <option>Light Gray/Sandy</option>           </select>         </div>          <div>           <label className="block text-sm font-bold text-gray-700 mb-1">2. How does it feel when wet?</label>           <select              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-800 focus:ring-2 focus:ring-amber-500 outline-none"             value={formData.texture}             onChange={(e) => setFormData({...formData, texture: e.target.value})}           >             <option>Loamy (holds shape slightly)</option>             <option>Sticky/Heavy (Clay)</option>             <option>Gritty/Falls apart (Sandy)</option>           </select>         </div>          <div>           <label className="block text-sm font-bold text-gray-700 mb-1">3. What happens after heavy rain?</label>           <select              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-800 focus:ring-2 focus:ring-amber-500 outline-none"             value={formData.drainage}             onChange={(e) => setFormData({...formData, drainage: e.target.value})}           >             <option>Water drains quickly</option>             <option>Water sits in pools for days</option>             <option>Water washes the topsoil away</option>           </select>         </div>          <div>           <label className="block text-sm font-bold text-gray-700 mb-1">4. Farming History</label>           <select              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-800 focus:ring-2 focus:ring-amber-500 outline-none"             value={formData.history}             onChange={(e) => setFormData({...formData, history: e.target.value})}           >             <option>Same crop planted every year</option>             <option>I rotate different crops</option>             <option>Land was resting (fallow)</option>           </select>         </div>          <button            onClick={analyzeSoil}           disabled={isLoading}           className="w-full mt-4 bg-amber-600 text-white font-bold text-lg py-4 rounded-xl shadow-md hover:bg-amber-700 transition flex justify-center items-center gap-2"         >           {isLoading ? <Activity size={24} className="animate-spin" /> : "Get Soil Score"}         </button>       </div>     ) : (       <div className="space-y-4">         <div className="bg-white p-5 rounded-2xl shadow-md border border-amber-200 border-t-4">           <h3 className="font-bold text-lg text-gray-900 mb-3 flex items-center gap-2">             <Sprout className="text-amber-600" size={24} /> Your Soil Diagnosis           </h3>           <div className="text-sm text-gray-700 space-y-2">              {formatAIResponse(result)}           </div>         </div>         <button            onClick={() => setResult(null)}           className="w-full bg-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-200 transition"         >           Check Another Field         </button>       </div>     )}   </div>  
); };

// --- Seasonal Farming Coach View --- const SeasonalView = () => { const [crop, setCrop] = useState(''); const [date, setDate] = useState(''); const [result, setResult] = useState(null); const [isLoading, setIsLoading] = useState(false);

const generatePlan = async () => { if (!crop || !date) return; setIsLoading(true);
const prompt = Create a simple seasonal farming timeline for growing ${crop}, planted on ${date}.    Provide 4-5 major milestones (e.g., Planting, Weeding/Fertilizing, Pest Check, Harvesting).    For each milestone, give an approximate date and one sentence of practical advice for a smallholder farmer.;      const systemPrompt = "You are a seasonal farming planner. Use simple language. Format your response with clear step-by-step milestones or bullet points so it is easy to read.";      const response = await callGemini(prompt, systemPrompt);   setResult(response);   setIsLoading(false);   
};

return (

Seasonal Coach

Get a timeline of when to weed, fertilize, and harvest.

 {!result ? (       <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">         <div>           <label className="block text-sm font-bold text-gray-700 mb-1">What crop are you planting?</label>           <input              type="text"              placeholder="e.g. Maize, Cassava, Tomatoes"             className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-800 focus:ring-2 focus:ring-cyan-500 outline-none"             value={crop}             onChange={(e) => setCrop(e.target.value)}           />         </div>          <div>           <label className="block text-sm font-bold text-gray-700 mb-1">When did/will you plant it?</label>           <input              type="date"              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-800 focus:ring-2 focus:ring-cyan-500 outline-none"             value={date}             onChange={(e) => setDate(e.target.value)}           />         </div>          <button            onClick={generatePlan}           disabled={isLoading || !crop || !date}           className="w-full mt-4 bg-cyan-600 text-white font-bold text-lg py-4 rounded-xl shadow-md hover:bg-cyan-700 transition disabled:opacity-50 flex justify-center items-center gap-2"         >           {isLoading ? <Activity size={24} className="animate-spin" /> : "Generate Farm Plan"}         </button>       </div>     ) : (       <div className="space-y-4">         <div className="bg-white p-5 rounded-2xl shadow-md border border-cyan-200 border-t-4">           <h3 className="font-bold text-lg text-gray-900 mb-3 flex items-center gap-2">             <Calendar className="text-cyan-600" size={24} /> Your {crop} Timeline           </h3>           <div className="text-sm text-gray-700 space-y-2">              {formatAIResponse(result)}           </div>         </div>         <button            onClick={() => setResult(null)}           className="w-full bg-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-200 transition"         >           Create Another Plan         </button>       </div>     )}   </div>  
); };

