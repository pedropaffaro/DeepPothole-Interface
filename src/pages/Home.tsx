import Button from "../components/Button";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GlassCard from "../components/GlassCard";

function Home() {
  return (
    <div className="min-h-screen font-[PT_Sans] flex flex-col bg-[#1B2237]">
      <section
        className="w-full flex-grow flex flex-col items-center pt-5 pb-16 px-6 relative overflow-hidden"
        style={{
          background:
            "radial-gradient(130% 130% at 30% 10%, #1B2237 0%, #202D53 43%, #2A48A3 65%, #1B2237 100%)",
        }}
      >
        <div className="w-full z-10 mb-12">
          <Navbar />
        </div>

        <div className="w-full max-w-[480px] lg:max-w-6xl flex flex-col lg:flex-row lg:items-center gap-12 z-10">
          <div className="flex-1 flex flex-col">
            <h1 className="text-4xl lg:text-5xl font-bold text-white text-center lg:text-left mb-10 tracking-wide">
              Nosso Projeto
            </h1>

            <div className="mb-8">
              <span className="text-2xl font-bold text-white border-b-4 border-[#F3C54F] pb-1">
                Objetivo
              </span>
              <p className="text-white text-[17px] mt-4 leading-relaxed">
                Identificar buracos nas vias a partir de imagens enviadas pelos
                próprios usuários.
              </p>
            </div>

            <div className="mb-10 lg:mb-14">
              <span className="text-2xl font-bold text-white border-b-4 border-[#F3C54F] pb-1 leading-[1.5]">
                IA e <br className="lg:hidden" />
                DeepLearning
              </span>
              <p className="text-white text-[17px] mt-4 leading-relaxed">
                Usamos inteligência artificial e técnicas de aprendizado
                profundo para analisar imagens e geolocalizar buracos em vias.
              </p>
            </div>

            <Button
              label={"Faça sua denúncia"}
              to="/complaint"
              className="hidden lg:block w-fit px-12"
            />
          </div>

          <div className="flex-1 flex flex-col">
            <div className="grid grid-cols-2 gap-4 lg:gap-6 mb-10 lg:mb-0">
              <GlassCard>
                <img
                  src="/seg1.png"
                  alt="Detecção de buraco 1"
                  className="w-full h-full object-cover rounded-[5px] aspect-[3/4] min-h-[250px] lg:min-h-[350px]"
                />
              </GlassCard>

              <GlassCard>
                <img
                  src="/seg2.png"
                  alt="Detecção de buraco 2"
                  className="w-full h-full object-cover rounded-[5px] aspect-[3/4] min-h-[250px] lg:min-h-[350px]"
                />
              </GlassCard>
            </div>

            <Button
              label={"Faça sua denúncia"}
              to="/complaint"
              className="lg:hidden"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
