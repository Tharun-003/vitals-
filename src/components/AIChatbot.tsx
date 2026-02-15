import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot, User, Send, Mic, MicOff, Volume2, VolumeX, X, MessageSquare, Globe } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

// Types for Speech Recognition (since it's not fully typed in standard TS yet)
interface IWindow extends Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
}

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: number;
}

const LANGUAGES = [
    { code: 'en-US', name: 'English', label: 'English (US)' },
    { code: 'hi-IN', name: 'Hindi', label: 'हिन्दी (Hindi)' },
    { code: 'es-ES', name: 'Spanish', label: 'Español' },
    { code: 'fr-FR', name: 'French', label: 'Français' },
];

const AIChatbot = () => {
    const { patientProfile } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: "Hello! I'm your AI Medical Assistant. How can I help you today?", sender: 'bot', timestamp: Date.now() }
    ]);
    const [input, setInput] = useState("");
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [language, setLanguage] = useState("en-US");
    const [recognition, setRecognition] = useState<any>(null);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Scroll to bottom on new message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isOpen]);

    // Initialize Speech Recognition
    useEffect(() => {
        const { webkitSpeechRecognition, SpeechRecognition } = window as unknown as IWindow;
        if (webkitSpeechRecognition || SpeechRecognition) {
            const SpeechRecognitionConstructor = SpeechRecognition || webkitSpeechRecognition;
            const recognitionInstance = new SpeechRecognitionConstructor();
            recognitionInstance.continuous = false;
            recognitionInstance.interimResults = true; // Show results in real-time
            recognitionInstance.lang = language;

            recognitionInstance.onresult = (event: any) => {
                let finalTranscript = "";
                let interimTranscript = "";

                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }

                // For simplicity, we just set the input to the latest transcript chunk
                // In a real app, we'd append or manage cursor position
                if (finalTranscript || interimTranscript) {
                    setInput(finalTranscript || interimTranscript);
                }
            };

            recognitionInstance.onend = () => {
                setIsListening(false);
                // No auto-send
            };
            recognitionInstance.onerror = (event: any) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
            };

            setRecognition(recognitionInstance);
        }
    }, [language]);

    const toggleListening = () => {
        if (!recognition) return;
        if (isListening) {
            recognition.stop();
            setIsListening(false);
        } else {
            recognition.start();
            setIsListening(true);
        }
    };

    const stopSpeaking = () => {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
    };

    const speakText = (text: string) => {
        stopSpeaking();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = language;
        utterance.onend = () => setIsSpeaking(false);
        setIsSpeaking(true);
        window.speechSynthesis.speak(utterance);
    };

    // Generic conversational AI response (simulated)
    const generateAIResponse = (query: string): string => {
        const lowerQuery = query.toLowerCase();
        const firstName = patientProfile?.fullName?.split(" ")[0] || "User";

        // Purely conversational responses
        if (lowerQuery.includes("hello") || lowerQuery.includes("hi")) {
            return `Hello ${firstName}! I am listening. How can I help you today?`;
        }
        if (lowerQuery.includes("my details") || lowerQuery.includes("who am i") || lowerQuery.includes("profile")) {
            if (patientProfile) {
                return `You are ${patientProfile.fullName}, a ${patientProfile.age}-year-old ${patientProfile.gender}. Your blood group is ${patientProfile.bloodGroup}.`;
            } else {
                return "I don't have your full profile details yet. Please update your profile in the sidebar.";
            }
        }
        if (lowerQuery.includes("hospital id")) {
            return patientProfile?.hospitalId ? `Your Hospital ID is ${patientProfile.hospitalId}.` : "I don't see a Hospital ID linked to your account.";
        }
        if (lowerQuery.includes("thank")) {
            return "You're welcome! Let me know if you need anything else.";
        }
        if (lowerQuery.includes("bye")) {
            return "Goodbye! Take care of your health.";
        }

        // Fallback for medical queries - acting as a generic listener/guide
        return "I understand. I am here to chat and assist with your medical queries. Please go on.";
    };

    const handleSend = (text: string = input) => {
        if (!text.trim()) return;

        const newUserMsg: Message = { id: crypto.randomUUID(), text, sender: 'user', timestamp: Date.now() };
        setMessages(prev => [...prev, newUserMsg]);
        setInput("");

        // Simulate AI Delay
        setTimeout(() => {
            const responseText = generateAIResponse(text);
            const newBotMsg: Message = { id: crypto.randomUUID(), text: responseText, sender: 'bot', timestamp: Date.now() };
            setMessages(prev => [...prev, newBotMsg]);
            speakText(responseText);
        }, 1000);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <>
            {/* Floating Toggle Button */}
            <div className="fixed bottom-6 right-6 z-50">
                <Button
                    size="icon"
                    className={cn(
                        "h-14 w-14 rounded-full shadow-xl transition-all duration-300 hover:scale-110",
                        isOpen ? "bg-red-500 hover:bg-red-600 rotate-90" : "bg-gradient-to-r from-indigo-600 to-purple-600 animate-bounce-slow"
                    )}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="h-6 w-6 text-white" /> : <Bot className="h-7 w-7 text-white" />}
                </Button>
            </div>

            {/* Chat Window */}
            <div className={cn(
                "fixed bottom-24 right-6 z-40 w-full max-w-[380px] transition-all duration-300 transform origin-bottom-right",
                isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
            )}>
                <Card className="border-indigo-100 dark:border-indigo-900 shadow-2xl overflow-hidden backdrop-blur-sm bg-white/95 dark:bg-slate-900/95">
                    <CardHeader className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4">
                        <div className="flex justify-between items-center text-white">
                            <div className="flex items-center gap-2">
                                <Bot className="h-5 w-5" />
                                <CardTitle className="text-base font-medium">VITALS AI Assistant</CardTitle>
                            </div>
                            <div className="flex items-center gap-1">
                                <Globe className="h-4 w-4 opacity-70" />
                                <select
                                    className="bg-transparent text-xs border-none outline-none cursor-pointer font-medium"
                                    value={language}
                                    onChange={(e) => setLanguage(e.target.value)}
                                >
                                    {LANGUAGES.map(lang => (
                                        <option key={lang.code} value={lang.code} className="text-black">{lang.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="p-0">
                        <ScrollArea className="h-[350px] p-4">
                            <div className="space-y-4">
                                {messages.map((msg) => (
                                    <div key={msg.id} className={cn("flex gap-2 max-w-[85%]", msg.sender === 'user' ? "ml-auto flex-row-reverse" : "")}>
                                        <Avatar className="h-8 w-8 mt-1">
                                            {msg.sender === 'user' ? (
                                                <AvatarFallback className="bg-slate-200 text-slate-600"><User className="h-4 w-4" /></AvatarFallback>
                                            ) : (
                                                <AvatarFallback className="bg-indigo-100 text-indigo-600"><Bot className="h-4 w-4" /></AvatarFallback>
                                            )}
                                        </Avatar>
                                        <div className={cn(
                                            "rounded-2xl px-4 py-2 text-sm shadow-sm",
                                            msg.sender === 'user'
                                                ? "bg-indigo-600 text-white rounded-tr-none"
                                                : "bg-slate-100 dark:bg-slate-800 text-foreground rounded-tl-none"
                                        )}>
                                            {msg.text}
                                        </div>
                                    </div>
                                ))}
                                {/* Typing Indicator */}
                                {messages[messages.length - 1].sender === 'user' && !messages.find(m => m.timestamp > Date.now()) && (
                                    <div className="flex gap-2">
                                        <Avatar className="h-8 w-8"><AvatarFallback className="bg-indigo-100"><Bot className="h-4 w-4" /></AvatarFallback></Avatar>
                                        <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl rounded-tl-none px-4 py-2 flex items-center gap-1">
                                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                                        </div>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>
                        </ScrollArea>
                    </CardContent>

                    <CardFooter className="p-3 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-2 w-full">
                            <Button
                                size="icon"
                                variant="ghost"
                                className={cn("rounded-full transition-colors", isListening ? "text-red-500 bg-red-100 hover:bg-red-200" : "text-slate-500 hover:bg-slate-200")}
                                onClick={toggleListening}
                            >
                                {isListening ? <MicOff className="h-5 w-5 animate-pulse" /> : <Mic className="h-5 w-5" />}
                            </Button>
                            <Input
                                placeholder={isListening ? "Listening..." : "Type a message..."}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                className="border-0 focus-visible:ring-0 bg-transparent px-2 shadow-none"
                            />
                            {isSpeaking && (
                                <Button size="icon" variant="ghost" onClick={stopSpeaking} className="shrink-0 text-indigo-500">
                                    <VolumeX className="h-5 w-5" />
                                </Button>
                            )}
                            <Button size="icon" onClick={() => handleSend()} disabled={!input.trim()} className="shrink-0 bg-indigo-600 hover:bg-indigo-700 rounded-full h-9 w-9">
                                <Send className="h-4 w-4 text-white" />
                            </Button>
                        </div>
                    </CardFooter>
                </Card>
            </div>
        </>
    );
};

export default AIChatbot;
