import { useState } from "react";

import { ArrowLeft, MapPin, Users, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const departments = [
    { id: "cse", label: "CSE / AI&DS", color: "from-blue-500 to-cyan-500" },
    { id: "ece", label: "ECE", color: "from-orange-500 to-red-500" },
    { id: "eee", label: "EEE", color: "from-yellow-400 to-orange-500" },
    { id: "civil", label: "Civil", color: "from-green-500 to-emerald-600" },
    { id: "mech", label: "Mech", color: "from-slate-500 to-gray-500" },
    { id: "sh", label: "S & H", color: "from-indigo-500 to-violet-500" },
    { id: "mba", label: "MBA", color: "from-purple-500 to-pink-500" },
];

const eventsData = {
    cse: [
        {
            title: "Reality Remix",
            category: "Technical",
            description: "Reality Remix overlays digital elements onto the real world (AR) or places you in fully immersive VR worlds. Experience the future of gaming and interaction.",
            faculty: "Jesiya Shahul S AP/CSE",
            student: "Mr. Alagurajan (AP/CSE), N. Dhanushan (III CSE)",
            type: "AR/VR"
        },
        {
            title: "UI Battle",
            category: "Technical",
            description: "A frontend web design challenge. Design and develop a creative user interface within a limited time based on a problem statement. Evaluates design thinking and technical skills.",
            faculty: "Mr. R. Vigneshwaran AP/CSE",
            student: "Ms. Priya Dharshini J (III Year)",
            type: "Design"
        },
        {
            title: "T60",
            category: "AI / Tech",
            description: "Proposed AI Model creation event. The main objective is to provide a problem statement and creates an AI Model.",
            faculty: "Mrs. R. Santhanya AP/CSE",
            student: "Yuvaprajan (III AI&DS), Sanjit Sriram (III AI&DS)",
            type: "AI Model"
        },
        {
            title: "Bug Busters",
            category: "Coding",
            description: "The player's objective is to eliminate bugs (insects) that appear randomly on the screen before they reach certain areas or cause penalty.",
            faculty: "Mr. C. Pravin Kumar AP/CSE",
            student: "Nirupama (II AI&DS), Rajab Nisha (II AI&DS)",
            type: "Debugging"
        }
    ],
    ece: [
        {
            title: "Robo Kick",
            category: "Technical",
            description: "Robot mechanism and quick decision making. Test your bot's agility and your controlling skills.",
            faculty: "Mr. R. Kubendran (AP/ECE)",
            student: "T. Yogananth & Majith",
            type: "Robotics"
        },
        {
            title: "Feel The Shock",
            category: "Technical",
            description: "The game builds excitement as players compete to finish the task faster than their opponent. A test of speed and precision.",
            faculty: "Mr. S. Essaki Muthu (AP/ECE)",
            student: "R. Ragunath & S. Godwinraj",
            type: "Circuit"
        }
    ],
    eee: [
        {
            title: "Think - Link - Tech",
            category: "Technical",
            description: "Images provided in slides. Students discuss in teams to come out with the actual technical word. Test of definition and technical related content.",
            faculty: "Mrs. C. Kala Rani",
            student: "V. Shajin Vishnu (II EEE)",
            type: "Quiz"
        },
        {
            title: "Components Hunts",
            category: "Technical",
            description: "Check the component visually for any obvious issues. If the component is in a circuit board, replace it if necessary.",
            faculty: "Dr. N. Ezhilmathi",
            student: "M. Alex (II EEE), Veerapandi S (II EEE)",
            type: "Circuit"
        }
    ],
    civil: [
        {
            title: "Think Fast",
            category: "Technical",
            description: "Technical quiz using KAHOOT APP on structures, transportation, materials, surveying, hydrology, etc.",
            faculty: "Mr. M. Dhivakar & Mrs. N. Thaiyamuthal",
            student: "Student Coordinators",
            type: "Quiz"
        },
        {
            title: "SURV - X",
            category: "Technical",
            description: "A treasure hunt based on Civil Engineering concepts like leveling, materials, surveying. Final clue requires simple field measurement.",
            faculty: "Mr. V. Subburaj & Mrs. Nathiya",
            student: "Student Coordinators",
            type: "Treasure Hunt"
        }
    ],
    mech: [
        {
            title: "Brainy Fighters",
            category: "Technical",
            description: "Brainy Fighters: a quiz competition testing mechanical engineering knowledge and skills.",
            faculty: "Faculty In-Charge",
            student: "Student Coordinators",
            type: "Quiz"
        },
        {
            title: "Draftathon",
            category: "Technical",
            description: "CAD competition tests AutoCAD skills through 2D/3D model creation.",
            faculty: "Faculty In-Charge",
            student: "Student Coordinators",
            type: "Design"
        }
    ],
    sh: [
        {
            title: "Picture Puzzle",
            category: "Technical",
            description: "A visual reasoning challenge where participants solve puzzles based on images and patterns.",
            faculty: "Faculty In-Charge",
            student: "Student Coordinators",
            type: "Puzzle"
        },
        {
            title: "Timeline to techline",
            category: "Technical",
            description: "A chronological challenge connecting historical technology to modern advancements.",
            faculty: "Faculty In-Charge",
            student: "Student Coordinators",
            type: "Timeline"
        }
    ],
    mba: [
        {
            title: "BizQuest",
            category: "Technical",
            description: "Technical quiz using QR Code on companies, business strategies, history, people, and brands etc.",
            faculty: "Mr. K. Muthurjakannan & Farhana",
            student: "Student Coordinators",
            type: "Quiz"
        },
        {
            title: "Market Mania",
            category: "Technical",
            description: "Marketing strategy event. Define product identity, target audience, create engaging assets like trailers and visuals.",
            faculty: "Mr. Perumal & Harish",
            student: "Student Coordinators",
            type: "Marketing"
        },
        {
            title: "BYOB (Build Your Own Brand)",
            category: "Technical",
            description: "An immersive simulation where players develop their entrepreneurial skills by creating and managing a virtual company.",
            faculty: "Mr. Rooso & Agalya",
            student: "Student Coordinators",
            type: "Business"
        }
    ]
};

interface Event {
    title: string;
    category: string;
    description: string;
    faculty: string;
    student: string;
    type: string;
    icon?: string;
}

const EventCard = ({ event }: { event: Event }) => (
    <div
        className="group relative bg-card hover:bg-accent/5 overflow-hidden rounded-xl border border-border/50 transition-all duration-300 hover:shadow-lg hover:border-primary/50 animate-fade-in flex flex-col h-full"
    >
        <div className="p-6 space-y-4 flex-grow">
            <div className="flex justify-between items-start">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary`}>
                    {event.type}
                </span>
                <span className="text-xs text-muted-foreground font-mono">{event.category}</span>
            </div>

            <div>
                <h3 className="text-2xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {event.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                    {event.description}
                </p>
            </div>
        </div>

        <div className="px-6 pb-6 pt-0 mt-auto space-y-2 border-t border-border/50 pt-4">
            <div className="flex items-start gap-2 text-xs text-muted-foreground">
                <Users className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                    <span className="font-semibold text-foreground block">Faculty In-Charge:</span>
                    {event.faculty}
                </div>
            </div>
            <div className="flex items-start gap-2 text-xs text-muted-foreground">
                <Users className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <div>
                    <span className="font-semibold text-foreground block">Student In-Charge:</span>
                    {event.student}
                </div>
            </div>
        </div>

        {/* Decorative Gradient Bar */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </div>
);

const TechnicalEvents = () => {
    const [activeTab, setActiveTab] = useState("cse");

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Header */}
            <div className="relative py-12 md:py-16 px-4 bg-muted/20 border-b border-border/50 overflow-hidden">
                {/* Background Effects */}
                <div className="absolute inset-0 bg-grid-black/[0.05] dark:bg-grid-white/[0.05]" />
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />

                <div className="container mx-auto relative z-10">
                    <Link
                        to="/#events"
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors bg-background/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border/50 text-sm font-medium hover:bg-background/80"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Events
                    </Link>

                    <div className="max-w-4xl">
                        <h1 className="animate-fade-in-up opacity-0 font-display text-4xl md:text-6xl font-bold mb-3 tracking-tight">
                            Technical <span className="gradient-text animate-pulse-glow">Competitions</span>
                        </h1>
                        <p className="animate-fade-in-up opacity-0 [animation-delay:200ms] text-lg text-muted-foreground max-w-2xl leading-relaxed">
                            Showcase your technical prowess in our department-specific events.
                        </p>
                    </div>
                </div>
            </div>

            <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border/50">
                <div className="container mx-auto px-4">
                    <div className="flex items-center overflow-x-auto no-scrollbar gap-2 py-3 -mx-4 px-4 md:mx-0 md:px-0 md:justify-center">
                        {departments.map((dept) => (
                            <button
                                key={dept.id}
                                onClick={() => setActiveTab(dept.id)}
                                className={`
                  relative px-5 py-2 rounded-full font-accent text-sm font-medium transition-all duration-300 whitespace-nowrap flex-shrink-0
                  ${activeTab === dept.id
                                        ? "bg-primary text-primary-foreground shadow-sm"
                                        : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                                    }
                `}
                            >
                                {dept.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-12">
                <div key={activeTab} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                    {eventsData[activeTab as keyof typeof eventsData]?.map((event) => (
                        <EventCard key={event.title} event={event} />
                    ))}
                </div>
            </div>

        </div>
    );
};

export default TechnicalEvents;
