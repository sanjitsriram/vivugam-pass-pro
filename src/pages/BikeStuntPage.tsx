import bike from "../assets/bike.jpeg";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const BikeStuntPage = () => {
    return (
        <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
            <div className="absolute top-4 left-4 z-10">
                <Link to="/#events" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-sm font-medium hover:bg-white/20">
                    <ArrowLeft className="w-4 h-4" /> Back to Events
                </Link>
            </div>
            <img
                src={bike}
                alt="Bike Stunt Poster"
                className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl shadow-cyan-500/20"
            />
        </div>
    );
};

export default BikeStuntPage;
