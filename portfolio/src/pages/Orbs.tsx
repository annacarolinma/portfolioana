import Underconstructionpana from "../assets/images/Underconstructionpana.png";

export default function OrbsPage() {
    return (
        <div className="p-4 w-full h-full items-center flex flex-row justify-center">
            <img 
                src={Underconstructionpana} 
                alt="Under construction" 
                className="h-1/2 w-1/2 object-cover rounded-lg"
            />
            <p className="text-2xl">Building...</p>
        </div>
    );
}

