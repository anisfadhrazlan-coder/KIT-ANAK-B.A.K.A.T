import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, 
  ClipboardList, 
  LayoutDashboard, 
  Volume2, 
  ThumbsUp, 
  ThumbsDown, 
  ChevronRight, 
  ArrowLeft,
  CheckCircle2,
  Clock,
  User,
  GraduationCap,
  Sparkles,
  Download,
  Share2,
  MapPin,
  Briefcase,
  Trophy,
  Heart,
  Mic,
  MicOff
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import confetti from "canvas-confetti";
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import { getCareerSuggestion } from "./services/geminiService";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Constants & Types ---

const RIASEC_DATA: Record<string, { 
  name: string, 
  badge: string, 
  color: string, 
  description: string,
  careers: string[],
  pathways: string[]
}> = {
  R: {
    name: "Realistic (Praktikal / Kerja Tangan)",
    badge: "🛠️",
    color: "bg-red-500",
    description: "Fokus: Kerja fizikal, alatan, dan persekitaran luar.",
    careers: ["Pembantu Peruncitan", "Pembantu Pertanian", "Operator Dobi", "Pembantu Mekanik"],
    pathways: ["Kolej Vokasional MBPK (Kemahiran Manipulatif)", "PPKI (Vokasional)"]
  },
  I: {
    name: "Investigative (Penyelidikan / Saintifik)",
    badge: "🔍",
    color: "bg-blue-500",
    description: "Fokus: Memerhati, belajar, dan mengkaji benda hidup/alam.",
    careers: ["Pembantu Makmal", "Kemasukan Data", "Pembantu Perpustakaan"],
    pathways: ["Pendidikan Inklusif", "PPKI (Akademik)"]
  },
  A: {
    name: "Artistic (Kesenian / Kreatif)",
    badge: "🎨",
    color: "bg-pink-500",
    description: "Fokus: Kreativiti, muzik, dan rekaan visual.",
    careers: ["Pembuat Kraf", "Pembantu Grafik", "Kedai Bunga (Florist)"],
    pathways: ["PPKI (Seni Visual)", "Kolej Vokasional MBPK (Seni Reka)"]
  },
  S: {
    name: "Social (Sosial / Membantu Orang)",
    badge: "🤝",
    color: "bg-green-500",
    description: "Fokus: Berinteraksi, mengajar, dan menjaga kebajikan orang lain.",
    careers: ["Pembantu Taska", "Pembantu Hospitaliti", "Pembantu Kebajikan"],
    pathways: ["PPKI (Khidmat Masyarakat)", "Kolej Vokasional MBPK (Hospitaliti)"]
  },
  E: {
    name: "Enterprising (Keusahawanan / Perniagaan)",
    badge: "📢",
    color: "bg-orange-500",
    description: "Fokus: Menjual, memimpin, dan berniaga.",
    careers: ["Pembantu Jualan", "Krew Acara", "Pembantu Gerai Makanan"],
    pathways: ["PPKI (Keusahawanan)", "Kolej Vokasional MBPK (Pemasaran)"]
  },
  C: {
    name: "Conventional (Sistematik / Merekod)",
    badge: "📋",
    color: "bg-purple-500",
    description: "Fokus: Nombor, fail, mesin kira, dan tugas pejabat yang teratur.",
    careers: ["Kerani Pejabat", "Penjaga Stor", "Pembantu Fail"],
    pathways: ["PPKI (Pengurusan Pejabat)", "Kolej Vokasional MBPK (Pentadbiran)"]
  }
};

// --- Components ---

const Button = ({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button 
    className={cn(
      "px-4 py-2 rounded-lg font-medium transition-all active:scale-95 disabled:opacity-50 cursor-pointer",
      className
    )} 
    {...props} 
  />
);

// --- Pages ---

function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 p-6 text-white overflow-hidden relative">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl animate-pulse delay-700" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-2xl z-10"
      >
        <div className="bg-white p-6 rounded-[2.5rem] w-32 h-32 flex items-center justify-center mx-auto mb-8 shadow-2xl border-4 border-blue-200">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
          >
            <Trophy size={64} className="text-blue-600" />
          </motion.div>
        </div>
        <h1 className="text-6xl font-black mb-2 tracking-tight drop-shadow-lg">Kit Anak B.A.K.A.T.</h1>
        <p className="text-2xl font-bold opacity-90 mb-12 bg-white/20 backdrop-blur-sm py-2 px-6 rounded-full inline-block">
          Bimbingan Arah Kerjaya Anak Teristimewa
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link to="/student/login">
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white text-blue-600 p-10 rounded-[3rem] shadow-2xl hover:bg-blue-50 transition-all group border-b-8 border-blue-200"
            >
              <div className="text-6xl mb-4">🎒</div>
              <h2 className="text-3xl font-black mb-2">Murid</h2>
              <p className="text-lg font-medium opacity-70">Jom cari bakat anda!</p>
              <div className="mt-6 flex justify-center">
                <div className="bg-blue-600 text-white p-3 rounded-full group-hover:px-8 transition-all duration-300 flex items-center gap-2">
                  <span className="hidden group-hover:inline font-bold">MULA</span>
                  <ChevronRight />
                </div>
              </div>
            </motion.div>
          </Link>
          
          <Link to="/counselor">
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-indigo-700 text-white p-10 rounded-[3rem] shadow-2xl hover:bg-indigo-800 transition-all group border-b-8 border-indigo-900"
            >
              <div className="text-6xl mb-4">👨‍🏫</div>
              <h2 className="text-3xl font-black mb-2">Kaunselor</h2>
              <p className="text-lg font-medium opacity-70">Urus data & laporan murid.</p>
              <div className="mt-6 flex justify-center">
                <div className="bg-white text-indigo-700 p-3 rounded-full group-hover:px-8 transition-all duration-300 flex items-center gap-2">
                  <span className="hidden group-hover:inline font-bold">MASUK</span>
                  <ChevronRight />
                </div>
              </div>
            </motion.div>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

function StudentLogin() {
  const [students, setStudents] = useState<any[]>([]);
  const navigate = useNavigate();

  const fetchStudents = async () => {
    try {
      const res = await fetch("/api/students");
      if (res.ok) {
        const data = await res.json();
        setStudents(data);
      }
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="min-h-screen bg-yellow-300 p-8 flex flex-col items-center">
      <motion.div 
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        className="flex items-center gap-4 mb-12"
      >
        <Link to="/" className="bg-black text-white p-3 rounded-full shadow-lg">
          <ArrowLeft size={32} />
        </Link>
        <h1 className="text-5xl font-black text-black uppercase tracking-widest">Siapa Anda?</h1>
        <button 
          onClick={fetchStudents}
          className="bg-white text-black p-3 rounded-full shadow-lg hover:bg-slate-100 transition-colors"
          title="Muat semula senarai"
        >
          <Clock size={32} />
        </button>
      </motion.div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 w-full max-w-6xl">
        {students.map(s => (
          <motion.button
            key={s.id}
            whileHover={{ scale: 1.05, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(`/student/assessment/${s.id}`)}
            className="bg-white border-8 border-black p-10 rounded-[4rem] shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center cursor-pointer group"
          >
            <div className="w-32 h-32 bg-blue-500 rounded-full mb-6 flex items-center justify-center text-white text-6xl font-black border-4 border-black group-hover:bg-pink-500 transition-colors">
              {s.name[0]}
            </div>
            <span className="text-3xl font-black text-black mb-1">{s.name}</span>
            <span className="text-xl font-bold text-blue-600 bg-blue-50 px-4 py-1 rounded-full">{s.class}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function StudentAssessment() {
  const { id } = useParams();
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState("");
  const navigate = useNavigate();
  const recognitionRef = useRef<any>(null);
  const shouldListenRef = useRef(false);
  const retryTimeoutRef = useRef<any>(null);

  // Audio Context for sound effects
  const playSound = (type: 'pop' | 'success' | 'like' | 'dislike') => {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    if (type === 'pop') {
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(440, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.1);
    } else if (type === 'like') {
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
      oscillator.frequency.exponentialRampToValueAtTime(1046.50, audioCtx.currentTime + 0.15); // C6
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.15);
    } else if (type === 'dislike') {
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(329.63, audioCtx.currentTime); // E4
      oscillator.frequency.exponentialRampToValueAtTime(164.81, audioCtx.currentTime + 0.2); // E3
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.2);
    } else {
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
      oscillator.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1); // E5
      oscillator.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.2); // G5
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.3);
    }
  };

  useEffect(() => {
    fetch("/api/questions").then(res => res.json()).then(setQuestions);
    return () => {
      if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, []);

  const speak = (text: string, onEnd?: () => void) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ms-MY';
    if (onEnd) utterance.onend = onEnd;
    window.speechSynthesis.speak(utterance);
  };

  // Auto-read question when it changes
  useEffect(() => {
    if (questions.length > 0 && !isFinished) {
      const q = questions[currentIdx];
      const prompt = `${q.text}. Katakan Suka atau Tidak Suka.`;
      speak(prompt, () => {
        if (shouldListenRef.current) startListening();
      });
    }
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [currentIdx, questions, isFinished]);

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Browser anda tidak menyokong pengecaman suara.");
      return;
    }

    // Stop any current speech before listening
    window.speechSynthesis.cancel();
    if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
    retryTimeoutRef.current = null;

    shouldListenRef.current = true;
    setIsListening(true);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'ms-MY';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setVoiceFeedback("Mendengar...");
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      console.log("Voice Input:", transcript);
      
      // Check for "Tidak Suka" or "No" first
      if (transcript.includes("tidak suka") || transcript.includes("no") || transcript.includes("dislike")) {
        setVoiceFeedback("Anda memilih: Tidak Suka");
        speak("Anda memilih Tidak Suka. Soalan seterusnya.");
        handleAnswer("Tidak Suka");
      } 
      // Then check for "Suka" or "Yes"
      else if (transcript.includes("suka") || transcript.includes("yes") || transcript.includes("like") || transcript.includes("ya")) {
        setVoiceFeedback("Anda memilih: Suka");
        speak("Anda memilih Suka. Soalan seterusnya.");
        handleAnswer("Suka");
      }
      // If it doesn't match, we stay silent and don't repeat what we heard
      // This prevents the "sensitivity" issue where it repeats background noise
    };

    recognition.onerror = (event: any) => {
      // Don't log 'no-speech' or 'aborted' as errors to the user
      if (event.error === 'no-speech' || event.error === 'aborted') {
        console.log(`Speech recognition ${event.error}, handling gracefully...`);
        return; 
      }
      
      console.error("Speech Recognition Error:", event.error);
      setIsListening(false);
      shouldListenRef.current = false;
      setVoiceFeedback(`Ralat: ${event.error}`);
    };

    recognition.onend = () => {
      // If we should still be listening, restart after a short delay
      if (shouldListenRef.current) {
        if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
        retryTimeoutRef.current = setTimeout(() => {
          retryTimeoutRef.current = null;
          if (shouldListenRef.current) {
            try {
              recognition.start();
            } catch (e) {
              // If already started or other issue, we'll try again on next onend
              console.log("Restart attempt failed, will try again...");
            }
          }
        }, 300); // Short delay to prevent CPU spike
      }
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch (e) {
      console.error("Failed to start recognition:", e);
    }
  };

  const stopListening = () => {
    shouldListenRef.current = false;
    setIsListening(false);
    setVoiceFeedback("");
    if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    window.speechSynthesis.cancel();
  };

  const handleAnswer = (answer: string) => {
    window.speechSynthesis.cancel();
    if (answer === "Suka") {
      playSound('like');
    } else {
      playSound('dislike');
    }
    const newAnswers = [...answers, { questionId: questions[currentIdx].id, answer }];
    setAnswers(newAnswers);
    
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      submit(newAnswers);
    }
  };

  const submit = async (finalAnswers: any[]) => {
    await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentId: id, responses: finalAnswers })
    });
    playSound('success');
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
    setIsFinished(true);
  };

  if (questions.length === 0) return <div className="min-h-screen flex items-center justify-center text-4xl font-black">Sila tunggu...</div>;

  if (isFinished) {
    return (
      <div className="min-h-screen bg-green-400 flex flex-col items-center justify-center p-8 text-center overflow-hidden">
        <motion.div 
          initial={{ scale: 0, rotate: -180 }} 
          animate={{ scale: 1, rotate: 0 }} 
          className="text-[12rem] mb-8"
        >
          🏆
        </motion.div>
        <h1 className="text-8xl font-black text-white mb-4 drop-shadow-lg">TAHNIAH!</h1>
        <p className="text-4xl font-bold text-white mb-12">Anda telah berjaya mencari bakat anda!</p>
        <Button 
          onClick={() => navigate(`/student/result/${id}`)}
          className="bg-white text-green-600 text-5xl px-16 py-8 rounded-[3rem] font-black shadow-[0_12px_0px_0px_rgba(0,0,0,0.1)] hover:scale-105 transition-transform"
        >
          LIHAT BAKAT SAYA
        </Button>
      </div>
    );
  }

  const q = questions[currentIdx];

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Progress Bar */}
      <div className="h-8 bg-slate-100 w-full relative overflow-hidden">
        <motion.div 
          className="h-full bg-gradient-to-r from-blue-500 to-cyan-400" 
          initial={{ width: 0 }}
          animate={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-xs font-black text-slate-500 uppercase tracking-widest">
          Soalan {currentIdx + 1} daripada {questions.length}
        </div>
      </div>

      {/* Voice Control Toggle */}
      <div className="absolute top-12 right-8 z-10">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => isListening ? stopListening() : startListening()}
          className={cn(
            "flex items-center gap-3 px-6 py-3 rounded-full border-4 border-black font-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-colors",
            isListening ? "bg-red-500 text-white" : "bg-yellow-400 text-black"
          )}
        >
          {isListening ? <MicOff size={24} /> : <Mic size={24} />}
          {isListening ? "MATIKAN SUARA" : "GUNA SUARA"}
        </motion.button>
      </div>
      
      <main className="flex-1 flex flex-col items-center justify-center p-6 max-w-5xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="w-full flex flex-col items-center"
          >
            <div className="relative w-full max-w-3xl mb-12">
              <img 
                src={q.image_url} 
                alt="Activity" 
                referrerPolicy="no-referrer"
                className="w-full aspect-video object-cover rounded-[4rem] border-8 border-black shadow-[20px_20px_0px_0px_rgba(0,0,0,1)]"
              />
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => speak(q.text)}
                className="absolute -bottom-6 -right-6 p-8 bg-blue-600 text-white rounded-full border-4 border-black shadow-xl cursor-pointer"
              >
                <Volume2 size={64} />
              </motion.button>
            </div>
            
            <h2 className="text-6xl md:text-7xl font-black text-black text-center leading-tight mb-8 px-4">
              {q.text}
            </h2>

            {voiceFeedback && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 bg-blue-50 border-2 border-blue-200 px-8 py-4 rounded-2xl text-blue-700 font-black text-2xl flex items-center gap-4"
              >
                <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse" />
                {voiceFeedback}
              </motion.div>
            )}

            <div className="grid grid-cols-2 gap-16 w-full max-w-3xl">
              <motion.button 
                whileHover={{ scale: 1.05, y: -10 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleAnswer("Suka")}
                className="p-12 rounded-[4rem] bg-green-500 border-8 border-black shadow-[0_12px_0px_0px_rgba(0,0,0,1)] text-white flex flex-col items-center gap-6 cursor-pointer"
              >
                <ThumbsUp size={120} />
                <span className="text-5xl font-black uppercase tracking-tighter">SUKA</span>
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, y: -10 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleAnswer("Tidak Suka")}
                className="p-12 rounded-[4rem] bg-red-500 border-8 border-black shadow-[0_12px_0px_0px_rgba(0,0,0,1)] text-white flex flex-col items-center gap-6 cursor-pointer"
              >
                <ThumbsDown size={120} />
                <span className="text-5xl font-black uppercase tracking-tighter">TIDAK</span>
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

function StudentResult() {
  const { id } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [aiSuggestions, setAiSuggestions] = useState<any[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(`/api/students/${id}`);
      const json = await res.json();
      setData(json);
      
      if (json.responses.length > 0) {
        try {
          const suggestions = await getCareerSuggestion(json.responses);
          setAiSuggestions(suggestions);
        } catch (err) {
          console.error("AI Error:", err);
        }
      }
      setLoading(false);
    };
    fetchData();
  }, [id]);

  const calculateRIASEC = () => {
    if (!data) return [];
    const scores: Record<string, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    data.responses.forEach((r: any) => {
      if (r.answer === 'Suka') {
        scores[r.riasec_type] = (scores[r.riasec_type] || 0) + 1;
      }
    });
    return Object.entries(scores)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 2)
      .map(([type]) => type);
  };

  const shareResult = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    alert("Pautan keputusan telah disalin! Anda boleh hantar kepada ibu bapa.");
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    const topTypes = calculateRIASEC();
    
    doc.setFontSize(22);
    doc.text("Laporan Bakat B.A.K.A.T.", 105, 20, { align: "center" });
    
    doc.setFontSize(14);
    doc.text(`Nama: ${data.student.name}`, 20, 40);
    doc.text(`Kelas: ${data.student.class}`, 20, 50);
    doc.text(`Tarikh: ${new Date().toLocaleDateString()}`, 20, 60);
    
    doc.setFontSize(18);
    doc.text("Keputusan RIASEC", 20, 80);
    
    let y = 90;
    topTypes.forEach((type, i) => {
      const info = RIASEC_DATA[type];
      doc.setFontSize(14);
      doc.text(`${i + 1}. ${info.name}`, 20, y);
      doc.setFontSize(10);
      doc.text(info.description, 20, y + 5);
      y += 20;
    });
    
    doc.setFontSize(18);
    doc.text("Cadangan Kerjaya", 20, y);
    y += 10;
    topTypes.forEach(type => {
      const info = RIASEC_DATA[type];
      info.careers.forEach(career => {
        doc.setFontSize(12);
        doc.text(`- ${career}`, 25, y);
        y += 7;
      });
      y += 5;
    });

    doc.setFontSize(18);
    doc.text("Hala Tuju Sekolah Menengah", 20, y);
    y += 10;
    topTypes.forEach(type => {
      const info = RIASEC_DATA[type];
      info.pathways.forEach(path => {
        doc.setFontSize(12);
        doc.text(`- ${path}`, 25, y);
        y += 7;
      });
    });
    
    doc.save(`Laporan_Bakat_${data.student.name}.pdf`);
  };

  const speak = (text: string, onEnd?: () => void) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ms-MY';
    if (onEnd) utterance.onend = onEnd;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleSpeakResults = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    let textToSpeak = `Keputusan bakat untuk ${data.student.name}. `;
    textToSpeak += `Berdasarkan penilaian, anda mempunyai dua bakat utama. `;

    topTypes.forEach((type, i) => {
      const info = RIASEC_DATA[type];
      textToSpeak += `Bakat ${i === 0 ? 'pertama' : 'kedua'} anda ialah ${info.name}. ${info.description} `;
      textToSpeak += `Kerjaya yang sesuai untuk anda ialah ${info.careers.join(', ')}. `;
      textToSpeak += `Hala tuju sekolah yang dicadangkan ialah ${info.pathways.join(', ')}. `;
    });

    if (aiSuggestions.length > 0) {
      textToSpeak += "Nasihat tambahan daripada A.I. ";
      aiSuggestions.forEach(s => {
        textToSpeak += `Anda juga boleh menjadi ${s.career} kerana ${s.reason}. `;
      });
    }

    textToSpeak += "Tahniah dan teruskan berusaha untuk mencapai cita-cita anda!";

    speak(textToSpeak, () => setIsSpeaking(false));
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Menganalisis bakat anda...</div>;

  const topTypes = calculateRIASEC();

  return (
    <div className="min-h-screen bg-blue-50 p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-4xl text-white font-black border-4 border-black shadow-lg">
              {data.student.name[0]}
            </div>
            <div>
              <h1 className="text-5xl font-black text-black">{data.student.name}</h1>
              <p className="text-2xl font-bold text-blue-600">{data.student.class}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Button 
              onClick={handleSpeakResults}
              className={cn(
                "px-8 py-4 rounded-2xl flex items-center gap-2 text-xl font-bold shadow-xl transition-all",
                isSpeaking ? "bg-red-500 text-white animate-pulse" : "bg-yellow-400 text-black hover:scale-105"
              )}
            >
              {isSpeaking ? <MicOff /> : <Volume2 />}
              {isSpeaking ? "BERHENTI" : "BACA KEPUTUSAN"}
            </Button>
            <Button 
              onClick={downloadPDF}
              className="bg-black text-white px-8 py-4 rounded-2xl flex items-center gap-2 text-xl font-bold shadow-xl hover:scale-105"
            >
              <Download /> PDF
            </Button>
            <Button 
              onClick={() => navigate("/")}
              className="bg-white text-black border-4 border-black px-8 py-4 rounded-2xl flex items-center gap-2 text-xl font-bold shadow-xl hover:scale-105"
            >
              <ArrowLeft /> Mula Semula
            </Button>
          </div>
        </div>

        {/* RIASEC Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {topTypes.map((type, i) => {
            const info = RIASEC_DATA[type];
            return (
              <motion.div 
                key={type}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="bg-white p-10 rounded-[3rem] border-8 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden"
              >
                <div className={cn("absolute top-0 right-0 w-32 h-32 opacity-10 rounded-bl-full", info.color)} />
                <div className="text-8xl mb-6">{info.badge}</div>
                <h2 className="text-3xl font-black mb-4">{info.name}</h2>
                <p className="text-xl text-slate-600 font-medium leading-relaxed mb-8">
                  {info.description}
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-black flex items-center gap-2 mb-4 text-blue-600">
                      <Briefcase /> Kerjaya Sesuai
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {info.careers.map(c => (
                        <span key={c} className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl font-bold border-2 border-blue-100">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-black flex items-center gap-2 mb-4 text-pink-600">
                      <MapPin /> Hala Tuju Sekolah
                    </h3>
                    <div className="space-y-2">
                      {info.pathways.map(p => (
                        <div key={p} className="flex items-center gap-2 text-slate-700 font-bold">
                          <CheckCircle2 className="text-pink-500" size={20} /> {p}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* AI Suggestions Section */}
        {aiSuggestions.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-12 bg-gradient-to-r from-blue-600 to-indigo-700 p-12 rounded-[4rem] text-white shadow-2xl border-b-8 border-indigo-900"
          >
            <h2 className="text-4xl font-black mb-8 flex items-center gap-4">
              <Sparkles size={48} className="text-yellow-300" /> Nasihat Bakat AI
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {aiSuggestions.map((s, i) => (
                <div key={i} className="bg-white/10 p-8 rounded-3xl backdrop-blur-md border border-white/20">
                  <h3 className="text-2xl font-black mb-4 text-yellow-300">{s.career}</h3>
                  <p className="opacity-90 font-medium leading-relaxed">{s.reason}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Pathway Exploration Section */}
        <div className="bg-indigo-600 p-12 rounded-[4rem] text-white shadow-2xl border-b-8 border-indigo-900">
          <h2 className="text-4xl font-black mb-8 flex items-center gap-4">
            <Sparkles size={48} /> Ke Mana Selepas Ini?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-md border border-white/20">
              <h3 className="text-2xl font-black mb-4">PPKI</h3>
              <p className="opacity-80 font-medium">Program Pendidikan Khas Integrasi di sekolah menengah harian.</p>
            </div>
            <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-md border border-white/20">
              <h3 className="text-2xl font-black mb-4">Kolej Vokasional</h3>
              <p className="opacity-80 font-medium">Fokus kepada kemahiran teknikal dan vokasional untuk MBPK.</p>
            </div>
            <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-md border border-white/20">
              <h3 className="text-2xl font-black mb-4">Inklusif</h3>
              <p className="opacity-80 font-medium">Belajar bersama murid arus perdana dengan sokongan guru khas.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CounselorDashboard() {
  const [students, setStudents] = useState<any[]>([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: "", className: "", parentPhone: "" });

  const fetchStudents = async () => {
    try {
      const res = await fetch("/api/students");
      if (!res.ok) throw new Error("Gagal memuatkan senarai murid");
      const data = await res.json();
      setStudents(data);
      const completed = data.filter((s: any) => s.status === 'Completed').length;
      setStats({
        total: data.length,
        completed,
        pending: data.length - completed
      });
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.className) {
      alert("Sila isi Nama dan Kelas murid.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newStudent)
      });

      if (!response.ok) {
        let errorMessage = "Gagal menyimpan data murid";
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorMessage;
        } catch (e) {
          // If JSON parsing fails, use default message
        }
        throw new Error(errorMessage);
      }

      setNewStudent({ name: "", className: "", parentPhone: "" });
      setIsModalOpen(false);
      fetchStudents();
      alert("Murid berjaya ditambah!");
    } catch (err: any) {
      console.error("Error adding student:", err);
      alert("Ralat: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 p-8 hidden lg:flex flex-col">
        <div className="flex items-center gap-3 mb-12">
          <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg">
            <GraduationCap size={32} />
          </div>
          <span className="font-black text-2xl tracking-tight text-slate-900">Kit B.A.K.A.T.</span>
        </div>
        
        <nav className="space-y-3">
          <Link to="/counselor" className="flex items-center gap-4 p-4 bg-blue-50 text-blue-700 rounded-2xl font-bold transition-all">
            <LayoutDashboard size={24} /> Dashboard
          </Link>
          <Link to="/" className="flex items-center gap-4 p-4 text-slate-500 hover:bg-slate-100 rounded-2xl font-bold transition-all">
            <ArrowLeft size={24} /> Kembali
          </Link>
        </nav>
        
        <div className="mt-auto p-6 bg-slate-900 rounded-[2rem] text-white">
          <p className="text-xs font-bold opacity-50 uppercase mb-2">Kaunselor Aktif</p>
          <p className="font-black text-lg">Cikgu Aminah</p>
          <div className="mt-4 flex items-center gap-2 text-blue-400 text-sm font-bold">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" /> Dalam Talian
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 overflow-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 mb-2">Dashboard Kaunselor</h1>
            <p className="text-slate-500 font-medium text-lg">Pantau kemajuan bakat murid anda.</p>
          </div>
          <Button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl flex items-center gap-2 hover:bg-blue-700"
          >
            <Users size={20} /> Tambah Murid
          </Button>
        </header>

        {/* Add Student Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-[3rem] p-10 w-full max-w-md shadow-2xl border-8 border-blue-600"
              >
                <h2 className="text-3xl font-black mb-6">Tambah Murid Baru</h2>
                <form onSubmit={handleAddStudent} className="space-y-6">
                  <div>
                    <label className="block text-sm font-black uppercase tracking-widest text-slate-400 mb-2">Nama Murid</label>
                    <input 
                      autoFocus
                      type="text" 
                      required
                      value={newStudent.name}
                      onChange={e => setNewStudent({...newStudent, name: e.target.value})}
                      className="w-full bg-slate-100 border-2 border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-blue-600 font-bold text-lg"
                      placeholder="Contoh: Muhammad Ali"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-black uppercase tracking-widest text-slate-400 mb-2">Kelas</label>
                    <input 
                      type="text" 
                      required
                      value={newStudent.className}
                      onChange={e => setNewStudent({...newStudent, className: e.target.value})}
                      className="w-full bg-slate-100 border-2 border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-blue-600 font-bold text-lg"
                      placeholder="Contoh: 6 Bijak"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-black uppercase tracking-widest text-slate-400 mb-2">No. Telefon Penjaga</label>
                    <input 
                      type="text" 
                      value={newStudent.parentPhone}
                      onChange={e => setNewStudent({...newStudent, parentPhone: e.target.value})}
                      className="w-full bg-slate-100 border-2 border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-blue-600 font-bold text-lg"
                      placeholder="Contoh: 0123456789"
                    />
                  </div>
                  <div className="flex gap-4 pt-4">
                    <Button 
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-black"
                    >
                      BATAL
                    </Button>
                    <Button 
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-black shadow-lg disabled:bg-blue-300"
                    >
                      {isSubmitting ? "MENYIMPAN..." : "SIMPAN"}
                    </Button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-8 -mt-8 transition-all group-hover:scale-150" />
            <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl w-fit mb-6 relative">
              <Users size={32} />
            </div>
            <p className="text-5xl font-black text-slate-900 mb-1">{stats.total}</p>
            <p className="text-slate-500 font-bold uppercase tracking-wider text-sm">Jumlah Murid</p>
          </div>
          
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-bl-full -mr-8 -mt-8 transition-all group-hover:scale-150" />
            <div className="p-4 bg-green-50 text-green-600 rounded-2xl w-fit mb-6 relative">
              <CheckCircle2 size={32} />
            </div>
            <p className="text-5xl font-black text-slate-900 mb-1">{stats.completed}</p>
            <p className="text-slate-500 font-bold uppercase tracking-wider text-sm">Selesai</p>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-bl-full -mr-8 -mt-8 transition-all group-hover:scale-150" />
            <div className="p-4 bg-orange-50 text-orange-600 rounded-2xl w-fit mb-6 relative">
              <Clock size={32} />
            </div>
            <p className="text-5xl font-black text-slate-900 mb-1">{stats.pending}</p>
            <p className="text-slate-500 font-bold uppercase tracking-wider text-sm">Belum Mula</p>
          </div>
        </div>

        {/* Student Table */}
        <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-10 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h2 className="font-black text-2xl">Senarai Murid</h2>
            <div className="flex gap-4">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Cari murid..." 
                  className="bg-white border-2 border-slate-200 rounded-xl px-4 py-2 pl-10 focus:border-blue-500 outline-none font-medium"
                />
                <Users className="absolute left-3 top-2.5 text-slate-400" size={18} />
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-400 text-xs font-black uppercase tracking-widest">
                  <th className="px-10 py-6">Murid</th>
                  <th className="px-10 py-6">Kelas</th>
                  <th className="px-10 py-6">Status</th>
                  <th className="px-10 py-6">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map(s => (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-lg font-black text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                          {s.name[0]}
                        </div>
                        <div>
                          <p className="font-black text-slate-900 text-lg">{s.name}</p>
                          <p className="text-xs font-bold text-slate-400">{s.parent_phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-8 font-bold text-slate-600">{s.class}</td>
                    <td className="px-10 py-8">
                      <span className={cn(
                        "px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider",
                        s.status === 'Completed' ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                      )}>
                        {s.status}
                      </span>
                    </td>
                    <td className="px-10 py-8">
                      {s.status === 'Completed' ? (
                        <div className="flex gap-2">
                          <Link to={`/student/result/${s.id}`}>
                            <Button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg hover:bg-blue-700">
                              Keputusan
                            </Button>
                          </Link>
                          <Button 
                            onClick={() => {
                              const url = `${window.location.origin}/student/result/${s.id}`;
                              navigator.clipboard.writeText(url);
                              alert("Pautan keputusan telah disalin!");
                            }}
                            className="bg-slate-100 text-slate-600 p-2 rounded-xl hover:bg-slate-200"
                          >
                            <Share2 size={18} />
                          </Button>
                        </div>
                      ) : (
                        <Button className="bg-slate-100 text-slate-400 px-4 py-2 rounded-xl text-sm font-bold cursor-not-allowed">
                          Belum Selesai
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/student/assessment/:id" element={<StudentAssessment />} />
        <Route path="/student/result/:id" element={<StudentResult />} />
        <Route path="/counselor" element={<CounselorDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
