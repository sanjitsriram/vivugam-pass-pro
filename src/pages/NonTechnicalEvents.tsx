import { useState } from "react";
import { ArrowLeft, Users } from "lucide-react";
import { Link } from "react-router-dom";

const departments = [
    { id: "cse", label: "CSE / AI&DS" },
    { id: "ece", label: "ECE" },
    { id: "eee", label: "EEE" },
    { id: "civil", label: "Civil" },
    { id: "mech", label: "Mech" },
    { id: "sh", label: "S & H" },
    { id: "mba", label: "MBA" },
];

const eventsData = {
    cse: [
        {
            title: "Capture Clash",
            category: "Photography",
            description: "An on-the-spot photography competition. Capture the best moments within the college campus based on a given theme. Tests creativity, observation, and storytelling.",
            faculty: "Mrs. Muthulakshmi AP/CSE",
            student: "Mr. Yogesh (II Year)",
            type: "Creative"
        },
        {
            title: "SketchUp",
            category: "Art",
            description: "Creative drawing event where participants showcase their artistic skills and imagination. Sketch realistic portraits, doodles, or imaginative scenes.",
            faculty: "Mrs. G. Jayanandhini AP/CSE",
            student: "Viji (II AI&DS), Nasrin Parvin (II AI&DS)",
            type: "Creative"
        }
    ],
    ece: [
        {
            title: "Flip Flap Frenzy",
            category: "Fun",
            description: "An exciting and engaging activity designed to test skills, speed, and presence of mind.",
            faculty: "Mrs. M. Nithya (AP/ECE)",
            student: "A. Vijitha, B.R. Tejasri",
            type: "Fun"
        }
    ],
    eee: [
        {
            title: "Brushless Painting",
            category: "Art",
            description: "Chart, Colors and Cotton will be provided on the spot. Use of hand and cotton for painting allowed only.",
            faculty: "Mr. M. Karthikeyan",
            student: "L. Sountharya (II EEE), S. Kiran Surya (II EEE)",
            type: "Creative"
        }
    ],
    civil: [
        {
            title: "Rise and Fall",
            category: "Fun",
            description: "Participants must use balloons to knock down or move paper cups within a given time. Simple rules, lots of fun.",
            faculty: "Mr. Dhivakar & Ms. Thaiyamuthal",
            student: "III Year Students",
            type: "Fun"
        }
    ],
    mech: [
        {
            title: "Pick and Talk",
            category: "Non Technical",
            description: "Participants pick a topic from the lot on the spot and express their ideas clearly, confidently, and creatively.",
            faculty: "Mr. K. Sudarsun AP / MECH",
            student: "Student Coordinators",
            type: "Speaking"
        }
    ],
    sh: [
        {
            title: "Logic teaser",
            category: "Non Technical",
            description: "A fun and challenging event to test your logical reasoning and problem-solving skills with tricky teasers.",
            faculty: "Faculty In-Charge",
            student: "Student Coordinators",
            type: "Logic"
        }
    ],
    mba: [
        {
            title: "Trail of Titans",
            category: "Non Technical",
            description: "A strategic event testing leadership and management skills through various challenges.",
            faculty: "Faculty In-Charge",
            student: "Student Coordinators",
            type: "Management"
        },
        {
            title: "Squad Wars",
            category: "Non Technical",
            description: "A team-based competition involving fun and coordination tasks.",
            faculty: "Faculty In-Charge",
            student: "Student Coordinators",
            type: "Team"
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
        className="group relative bg-card hover:bg-accent/5 overflow-hidden rounded-xl border border-border/50 transition-all duration-300 hover:shadow-lg hover:border-glow-magenta/50 animate-fade-in flex flex-col h-full"
    >
        <div className="p-6 space-y-4 flex-grow">
            <div className="flex justify-between items-start">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-glow-magenta/10 text-glow-magenta`}>
                    {event.type}
                </span>
                <span className="text-xs text-muted-foreground font-mono">{event.category}</span>
            </div>

            <div>
                <h3 className="text-2xl font-display font-bold text-foreground mb-2 group-hover:text-glow-magenta transition-colors">
                    {event.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                    {event.description}
                </p>
            </div>
        </div>

        <div className="px-6 pb-6 pt-0 mt-auto space-y-2 border-t border-border/50 pt-4">
            <div className="flex items-start gap-2 text-xs text-muted-foreground">
                <Users className="w-4 h-4 text-glow-magenta shrink-0 mt-0.5" />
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
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-glow-magenta to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </div>
);

const NonTechnicalEvents = () => {
    const [activeTab, setActiveTab] = useState("cse");

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Header */}
            <div className="relative py-12 md:py-16 px-4 bg-muted/20 border-b border-border/50 overflow-hidden">
                {/* Background Effects */}
                <div className="absolute inset-0 bg-grid-black/[0.05] dark:bg-grid-white/[0.05]" />
                <div className="absolute top-0 right-0 w-64 h-64 bg-glow-magenta/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />

                <div className="container mx-auto relative z-10">
                    <Link
                        to="/#events"
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors bg-background/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border/50 text-sm font-medium hover:bg-background/80"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Events
                    </Link>

                    <div className="max-w-4xl">
                        <h1 className="animate-fade-in-up opacity-0 font-display text-4xl md:text-6xl font-bold mb-3 tracking-tight">
                            Non-Technical <span className="text-glow-magenta animate-pulse-glow">Events</span>
                        </h1>
                        <p className="animate-fade-in-up opacity-0 [animation-delay:200ms] text-lg text-muted-foreground max-w-2xl leading-relaxed">
                            Unleash your creativity and team spirit in our diverse range of fun competitions.
                        </p>
                    </div>
                </div>
            </div>
            {/* Tabs */}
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
                                        ? "bg-glow-magenta text-white shadow-sm"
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
                    {
                        (!eventsData[activeTab as keyof typeof eventsData] || eventsData[activeTab as keyof typeof eventsData].length === 0) && (
                            <div className="col-span-full text-center py-20 text-muted-foreground">
                                No non-technical events scheduled for this department.
                            </div>
                        )
                    }
                </div>
            </div>

        </div>
    );
};

export default NonTechnicalEvents;
