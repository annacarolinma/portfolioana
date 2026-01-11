import Underconstructionpana from "../assets/images/Underconstructionpana.png";

export default function OrbsPage() {
    return (
        <div className="p-4 w-full h-full items-center flex flex-col justify-center">
            <h1 className="text-3xl font-bold">Starfocus</h1>
            <img 
                src={Underconstructionpana} 
                alt="Under construction" 
                className="h-1/3 w-1/3 object-cover rounded-lg"
            />
            <p className="text-2xl">Under construction.</p>
        </div>
    );
}

