import { useNavigate } from "react-router";

function Navbar() {

  const navigate = useNavigate()

  return (
    <nav className="flex items-center justify-between w-full max-w-[480px] px-10 mt-3 py-3 mx-auto rounded-[30px] bg-black/50 backdrop-blur-[40px] border border-white/5 shadow-[0_20px_40px_rgba(0,0,0,0.5),inset_1.5px_1.5px_3px_rgba(255,255,255,0.2),inset_-2px_-2px_6px_rgba(0,0,0,0.5)]">
      <div onClick={()=>navigate('/')} className="flex flex-col text-white font-bold font-['Krona_One'] text-xl leading-[1.15] tracking-wide cursor-pointer">
        <span>Deep</span>
        <span>Pothole</span>
      </div>

      <div onClick={()=>navigate('/complaint')} className="text-[#f8f9fa] text-xl font-medium cursor-pointer hover:text-white transition-colors">
        Denúncia
      </div>
    </nav>
  );
}

export default Navbar;
