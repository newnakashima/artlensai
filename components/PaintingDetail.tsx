import React, { useState, useEffect, useRef } from 'react';
import { X, BookOpen, Brush, Lightbulb, Sparkles, Headphones, Loader2, Pause } from 'lucide-react';
import { Painting, PaintingAnalysis, LoadingState, Language } from '../types';
import { analyzePainting, generateAudioGuide, pcmToAudioBuffer } from '../services/geminiService';
import { UI_LABELS } from '../constants';

interface PaintingDetailProps {
  painting: Painting;
  language: Language;
  onClose: () => void;
}

const PaintingDetail: React.FC<PaintingDetailProps> = ({ painting, language, onClose }) => {
  const [analysis, setAnalysis] = useState<PaintingAnalysis | null>(null);
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);
  const labels = UI_LABELS[language];
  
  // Audio state
  const [audioStatus, setAudioStatus] = useState<LoadingState>(LoadingState.IDLE);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const audioBufferRef = useRef<AudioBuffer | null>(null);
  const startTimeRef = useRef<number>(0);
  const pauseTimeRef = useRef<number>(0);

  useEffect(() => {
    const fetchAnalysis = async () => {
      setStatus(LoadingState.LOADING);
      setAnalysis(null); // Reset previous analysis
      try {
        const result = await analyzePainting(painting, language);
        setAnalysis(result);
        setStatus(LoadingState.SUCCESS);
      } catch (error) {
        console.error(error);
        setStatus(LoadingState.ERROR);
      }
    };

    if (painting) {
      fetchAnalysis();
    }
    
    // Reset audio on language change or painting change
    stopAudio();
    setAudioStatus(LoadingState.IDLE);
    audioBufferRef.current = null;
    
    return () => {
        stopAudio();
        if (audioContextRef.current?.state !== 'closed') {
            audioContextRef.current?.close();
            audioContextRef.current = null;
        }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [painting, language]);

  const handleGenerateAudio = async () => {
    if (!analysis) return;
    
    setAudioStatus(LoadingState.LOADING);
    try {
        // Get raw PCM bytes
        const pcmBytes = await generateAudioGuide(painting, analysis, language);
        
        // Initialize Audio Context
        if (!audioContextRef.current) {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
        }
        
        // Convert raw PCM to AudioBuffer manually
        // decodeAudioData cannot handle raw PCM without headers
        const decodedBuffer = pcmToAudioBuffer(pcmBytes, audioContextRef.current, 24000);
        audioBufferRef.current = decodedBuffer;
        
        setAudioStatus(LoadingState.SUCCESS);
        playAudio();
        
    } catch (error) {
        console.error("Audio gen error", error);
        setAudioStatus(LoadingState.ERROR);
    }
  };

  const playAudio = () => {
    if (!audioContextRef.current || !audioBufferRef.current) return;

    // Handle resume from pause
    if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
    }

    const source = audioContextRef.current.createBufferSource();
    source.buffer = audioBufferRef.current;
    source.connect(audioContextRef.current.destination);
    
    // Calculate start time based on paused location
    const offset = pauseTimeRef.current;
    
    source.start(0, offset);
    startTimeRef.current = audioContextRef.current.currentTime - offset;
    
    sourceNodeRef.current = source;
    setIsPlaying(true);
    
    source.onended = () => {
        // Check if it ended naturally vs stopped
        if (audioContextRef.current && audioContextRef.current.currentTime >= startTimeRef.current + (audioBufferRef.current?.duration || 0)) {
             setIsPlaying(false);
             pauseTimeRef.current = 0;
        }
    };
  };

  const pauseAudio = () => {
      if (sourceNodeRef.current && audioContextRef.current) {
          sourceNodeRef.current.stop();
          pauseTimeRef.current = audioContextRef.current.currentTime - startTimeRef.current;
          setIsPlaying(false);
      }
  };

  const stopAudio = () => {
      if (sourceNodeRef.current) {
          try {
            sourceNodeRef.current.stop();
          } catch (e) { /* ignore if already stopped */ }
      }
      setIsPlaying(false);
      pauseTimeRef.current = 0;
  };
  
  const toggleAudio = () => {
      if (isPlaying) {
          pauseAudio();
      } else if (audioBufferRef.current) {
          playAudio();
      } else {
          handleGenerateAudio();
      }
  };

  return (
    <div className="fixed inset-0 z-50 bg-museum-900/95 backdrop-blur-xl overflow-y-auto">
      {/* Close Button */}
      <button 
        onClick={onClose}
        className="fixed top-6 right-6 z-50 p-2 bg-stone-800 rounded-full text-stone-400 hover:text-white hover:bg-stone-700 transition-all"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="min-h-screen flex flex-col lg:flex-row">
        {/* Image Section */}
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-screen relative bg-black flex items-center justify-center p-8">
            <img 
                src={painting.imageUrl} 
                alt={painting.title[language]}
                className="max-w-full max-h-full object-contain shadow-2xl"
            />
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 to-transparent p-8 lg:hidden">
                <h2 className="text-2xl font-serif text-white">{painting.title[language]}</h2>
                <p className="text-museum-gold">{painting.artist[language]}</p>
            </div>
        </div>

        {/* Content Section */}
        <div className="w-full lg:w-1/2 p-8 lg:p-16 lg:overflow-y-auto">
            <div className="max-w-2xl mx-auto space-y-10">
                
                {/* Header Info (Desktop) */}
                <div className="hidden lg:block border-b border-stone-800 pb-8">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-serif text-white mb-4 leading-tight">
                                {painting.title[language]}
                            </h1>
                            <div className="flex items-center gap-4 text-stone-400 text-lg">
                                <span className="text-museum-gold font-medium">{painting.artist[language]}</span>
                                <span>•</span>
                                <span>{painting.year}</span>
                            </div>
                        </div>
                        
                        {/* Audio Guide Button */}
                        {status === LoadingState.SUCCESS && (
                            <button
                                onClick={toggleAudio}
                                disabled={audioStatus === LoadingState.LOADING}
                                className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all min-w-[120px] ${
                                    isPlaying 
                                        ? 'bg-museum-gold/10 border-museum-gold text-museum-gold' 
                                        : 'bg-stone-800 border-stone-700 text-stone-300 hover:bg-stone-700'
                                }`}
                            >
                                {audioStatus === LoadingState.LOADING ? (
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                ) : isPlaying ? (
                                    <Pause className="w-6 h-6" />
                                ) : (
                                    <Headphones className="w-6 h-6" />
                                )}
                                <span className="text-xs font-medium uppercase tracking-wider">
                                    {audioStatus === LoadingState.LOADING ? labels.generating : isPlaying ? labels.pause : labels.audioButton}
                                </span>
                            </button>
                        )}
                    </div>
                    <div className="mt-4 flex gap-6 text-sm text-stone-500 font-mono">
                        <p><span className="text-stone-600 mr-2">{labels.medium}:</span>{painting.medium?.[language]}</p>
                        <p><span className="text-stone-600 mr-2">{labels.location}:</span>{painting.location?.[language]}</p>
                    </div>
                </div>

                {/* Analysis Content */}
                <div className="space-y-12">
                    {status === LoadingState.LOADING && (
                        <div className="flex flex-col items-center justify-center py-20 space-y-4 animate-pulse">
                            <div className="w-12 h-12 rounded-full border-2 border-museum-gold border-t-transparent animate-spin"></div>
                            <p className="text-stone-400 font-serif italic">{labels.loading}</p>
                        </div>
                    )}
                    
                    {status === LoadingState.ERROR && (
                        <div className="p-6 bg-red-900/20 border border-red-900/50 rounded-lg text-red-200 text-center">
                            {labels.error}
                        </div>
                    )}

                    {status === LoadingState.SUCCESS && analysis && (
                        <>
                            {/* Historical Context */}
                            <section className="group">
                                <div className="flex items-center gap-3 mb-4 text-museum-gold">
                                    <BookOpen className="w-5 h-5" />
                                    <h3 className="text-sm font-bold uppercase tracking-widest">{labels.historicalContext}</h3>
                                </div>
                                <p className="text-stone-300 leading-relaxed text-lg font-light">
                                    {analysis.historicalContext}
                                </p>
                            </section>

                            {/* Artistic Style */}
                            <section className="group">
                                <div className="flex items-center gap-3 mb-4 text-museum-gold">
                                    <Brush className="w-5 h-5" />
                                    <h3 className="text-sm font-bold uppercase tracking-widest">{labels.artisticStyle}</h3>
                                </div>
                                <p className="text-stone-300 leading-relaxed text-lg font-light">
                                    {analysis.artisticStyle}
                                </p>
                            </section>

                             {/* Symbolism */}
                             <section className="group">
                                <div className="flex items-center gap-3 mb-4 text-museum-gold">
                                    <Lightbulb className="w-5 h-5" />
                                    <h3 className="text-sm font-bold uppercase tracking-widest">{labels.symbolism}</h3>
                                </div>
                                <p className="text-stone-300 leading-relaxed text-lg font-light">
                                    {analysis.symbolism}
                                </p>
                            </section>

                            {/* Fun Fact Card */}
                            <div className="relative p-8 bg-gradient-to-br from-stone-800 to-stone-900 rounded-2xl border border-stone-700 overflow-hidden">
                                <Sparkles className="absolute top-4 right-4 text-museum-gold/20 w-24 h-24 -rotate-12" />
                                <h3 className="relative text-museum-gold font-serif font-bold text-xl mb-3">{labels.funFactTitle}</h3>
                                <p className="relative text-stone-300 italic">
                                    "{analysis.funFact}"
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PaintingDetail;