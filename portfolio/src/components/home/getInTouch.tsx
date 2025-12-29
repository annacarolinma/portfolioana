import "../../App.css";

export default function GetInTouch() {
  return (
    <div className="w-full flex justify-center mt-10">
      {/* CONTAINER CENTRALIZADO */}
      <div className="bg-[#1f2333] text-white rounded-xl p-8 w-full">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* ==== COLUNA ESQUERDA (TERMINAL STYLE) ==== */}
          <div className="font-mono text-lg">
            {/* Botões estilo terminal */}
            <div className="flex items-center gap-2 mb-6">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            </div>

            {/* Email */}
            <p className="mb-6 break-all text-md sm:text-lg md:text-lg lg:text-3xl pt-6">
              <span className="text-pink-400">~› </span>
              carolinamorellichaves@gmail.com
            </p>

            {/* Links */}
            <div className="flex flex-col gap-4 mt-6 pt-8">

              <a
                href="https://www.linkedin.com/in/ana-carolina-morelli-chaves-8959a0228/"
                target="_blank"
                className="relative group w-fit cursor-pointer text-md sm:text-lg md:text-lg lg:text-4xl"
              >
                linkedin
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-pink-400 transition-all duration-300 group-hover:w-full"></span>
              </a>

              <a
                href="https://github.com/annacarolinma"
                target="_blank"
                className="relative group w-fit cursor-pointer text-md sm:text-lg md:text-lg lg:text-4xl"
              >
                github
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-pink-400 transition-all duration-300 group-hover:w-full"></span>
              </a>

              <a
                href="https://www.behance.net/anaCarolinak"
                target="_blank"
                className="relative group w-fit cursor-pointer text-md sm:text-lg md:text-lg lg:text-4xl"
              >
                Behance
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-pink-400 transition-all duration-300 group-hover:w-full"></span>
              </a>

               <a
                href="https://www.instagram.com/watasyhayo_/?igsh=MW0wemIyZmprNTM0aQ%3D%3D&utm_source=qr#"
                target="_blank"
                className="relative group w-fit cursor-pointer text-md sm:text-lg md:text-lg lg:text-4xl"
              >
                Instagram
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-pink-400 transition-all duration-300 group-hover:w-full"></span>
              </a>

            </div>
          </div>

          {/* ==== FORM ==== */}
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">

            <div>
              <label className="block text-sm mb-1">First Name</label>
              <input
                type="text"
                className="w-full bg-transparent border-b border-gray-500 focus:border-pink-400 outline-none py-1"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Last Name</label>
              <input
                type="text"
                className="w-full bg-transparent border-b border-gray-500 focus:border-pink-400 outline-none py-1"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                className="w-full bg-transparent border-b border-gray-500 focus:border-pink-400 outline-none py-1"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Phone Number</label>
              <input
                type="text"
                className="w-full bg-transparent border-b border-gray-500 focus:border-pink-400 outline-none py-1"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm mb-1">Message</label>
              <textarea
                className="w-full bg-transparent border-b border-gray-500 focus:border-pink-400 outline-none py-1"
                rows={3}
                placeholder="Write your message..."
              ></textarea>
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button className="px-6 py-3 bg-[#1B3AD3] rounded-lg shadow-lg hover:bg-[#142CA6] hover:scale-[1.02]  active:bg-[#0F1F7A] active:scale-[0.98] 
    transition-all">
                Send Message
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
 