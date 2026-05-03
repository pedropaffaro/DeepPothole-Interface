import Footer from "../components/Footer";
import { useDropzone } from "react-dropzone";
import Navbar from "../components/Navbar";
import React, { useCallback, useState } from 'react';

function Complaint() {
  const [file, setFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    console.log(acceptedFiles);
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] }, // Aceita apenas imagens
    multiple: false             // Apenas um arquivo por vez
  });

  return ( 
    <div className="min-h-[100dvh] w-full overscroll-none font-sans flex flex-col pt-5"
        style={{
            background:
              "radial-gradient(130% 130% at 30% 10%, #1B2237 0%, #202D53 43%, #2A48A3 65%, #1B2237 100%)",
          }}
      >
        <Navbar/>
        <section className="w-full flex flex-col items-center pt-8 px-6 relative">
          <span className="text-5xl text-white font-bold mb-8">
            Faça sua denúncia
          </span>

          <div className="w-[96%] md:w-1/2 pt-6 rounded-xl flex flex-col">
            <span className="text-white text-l mb-4">Foto do Buraco</span>
            
            <div 
              {...getRootProps()} 
              className={`w-full bg-white/80 h-64 rounded-lg flex flex-col items-center justify-center cursor-pointer transition-colors ${
                isDragActive ? "border-blue-500": "border-gray-600 hover:border-blue-400"
              }`}
            >
              <input {...getInputProps()} />
              {file ? (
                <div className="text-center">
                  <p className="text-green-400 font-medium mb-2">Arquivo selecionado:</p>
                  <p className="text-white bg-slate-800 px-3 py-1 rounded truncate max-w-xs">{file.name}</p>
                </div>
              ) : isDragActive ? (
                <p className="text-blue-400 font-medium">Solte a imagem aqui...</p>
              ) : (
                <div className="flex flex-col items-center text-center text-gray-500 gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  <p>Arraste e solte uma imagem aqui, ou clique para selecionar</p>
                </div>
              )}
            </div>
            
            {file && (
              <button 
                className="mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                onClick={() => alert("Enviando " + file.name)}
              >
                Enviar Denúncia
              </button>

            )}
          </div>
        </section>
        
        <section className="w-full flex-grow flex flex-col items-center pt-4 pb-16 px-6 relative">
          <div className="w-[96%] md:w-1/2 pt-6 rounded-xl flex flex-col">
            <span className="text-white text-l mb-4">Localização</span>
        
            <div 
              className={`w-full h-48 bg-white/80 rounded-lg flex flex-col items-center justify-center cursor-pointer transition-colors ${
                isDragActive ? "border-blue-500": "border-gray-600 hover:border-blue-400"
              }`}
            >
              aaaaaaaaaaaaaa
            </div>
            
          </div>
        </section>

        <Footer />
    </div>
  );
}

export default Complaint;
