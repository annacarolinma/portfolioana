import { Link } from "react-router-dom";

export default function Topbar() {
  return (
    <nav className="w-full px-10 py-8 flex flex-row justify-between items-center sticky top-0 z-50">
      <div className="text-xl font-silkscreen text-[#2B2B2B]">
        Ana Portfolio
      </div>
      <div className="flex gap-6 text-[#2B2B2B]">
        <Link to="/" className="text-lg font-spacemono" >Home</Link>
        <Link to="/about" className="text-lg font-spacemono">About</Link>
        <Link to="/projects" className="text-lg font-spacemono">Projects</Link>
      </div>
    </nav>
  );
}
