import React, { useState, useRef } from 'react';
import { Search, ChevronDown, ChevronLeft, ChevronRight, Share2, Type, Bookmark, Sun, Moon, MoreHorizontal, Check, X, ArrowLeft } from 'lucide-react';

// Données simplifiées pour le prototype
const BIBLE_STRUCTURE = {
  OT: [
    { name: 'Genèse', chapters: 50 },
    { name: 'Exode', chapters: 40 },
    { name: 'Lévitique', chapters: 27 },
    { name: 'Nombres', chapters: 36 },
    { name: 'Deutéronome', chapters: 34 },
    { name: 'Josué', chapters: 24 },
    { name: 'Juges', chapters: 21 },
    { name: 'Ruth', chapters: 4 },
    { name: '1 Samuel', chapters: 31 },
    { name: '2 Samuel', chapters: 24 },
    { name: 'Psaumes', chapters: 150 },
    { name: 'Proverbes', chapters: 31 },
    { name: 'Ésaïe', chapters: 66 },
    { name: 'Jérémie', chapters: 52 },
  ],
  NT: [
    { name: 'Matthieu', chapters: 28 },
    { name: 'Marc', chapters: 16 },
    { name: 'Luc', chapters: 24 },
    { name: 'Jean', chapters: 21 },
    { name: 'Actes', chapters: 28 },
    { name: 'Romains', chapters: 16 },
    { name: '1 Corinthiens', chapters: 16 },
    { name: '2 Corinthiens', chapters: 13 },
    { name: 'Galates', chapters: 6 },
    { name: 'Éphésiens', chapters: 6 },
    { name: 'Philippiens', chapters: 4 },
    { name: 'Colossiens', chapters: 4 },
    { name: 'Apocalypse', chapters: 22 },
  ]
};

export const BibleReader: React.FC = () => {
  const [fontSize, setFontSize] = useState(18);
  const [selectedBook, setSelectedBook] = useState('Jean');
  const [chapter, setChapter] = useState(1);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [highlightedVerses, setHighlightedVerses] = useState<number[]>([]);
  const [showToast, setShowToast] = useState(false);

  // Selector State
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const [selectorStep, setSelectorStep] = useState<'BOOKS' | 'CHAPTERS'>('BOOKS');
  const [tempSelectedBook, setTempSelectedBook] = useState<string>('');
  const [currentTestamentTab, setCurrentTestamentTab] = useState<'NT' | 'OT'>('NT');

  const scrollRef = useRef<HTMLDivElement>(null);

  const toggleHighlight = (verseId: number) => {
    if (highlightedVerses.includes(verseId)) {
      setHighlightedVerses(prev => prev.filter(id => id !== verseId));
    } else {
      setHighlightedVerses(prev => [...prev, verseId]);
    }
  };

  const toggleBookmark = () => {
    const newState = !isBookmarked;
    setIsBookmarked(newState);
    if (newState) {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 2000);
    }
  };

  const openSelector = () => {
    setSelectorStep('BOOKS');
    setIsSelectorOpen(true);
  };

  const handleBookSelect = (bookName: string) => {
    setTempSelectedBook(bookName);
    setSelectorStep('CHAPTERS');
  };

  const handleChapterSelect = (chap: number) => {
    setSelectedBook(tempSelectedBook);
    setChapter(chap);
    setIsSelectorOpen(false);
    setHighlightedVerses([]); // Reset highlights on new chapter
    scrollRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  };

  const bibleText = [
    { verse: 1, text: "Au commencement était la Parole, et la Parole était avec Dieu, et la Parole était Dieu." },
    { verse: 2, text: "Elle était au commencement avec Dieu." },
    { verse: 3, text: "Toutes choses ont été faites par elle, et rien de ce qui a été fait n'a été fait sans elle." },
    { verse: 4, text: "En elle était la vie, et la vie était la lumière des hommes." },
    { verse: 5, text: "La lumière luit dans les ténèbres, et les ténèbres ne l'ont point reçue." },
    { verse: 6, text: "Il y eut un homme envoyé de Dieu: son nom était Jean." },
    { verse: 7, text: "Il vint pour servir de témoin, pour rendre témoignage à la lumière, afin que tous crussent par lui." },
    { verse: 8, text: "Il n'était pas la lumière, mais il parut pour rendre témoignage à la lumière." },
    { verse: 9, text: "Cette lumière était la véritable lumière, qui, en venant dans le monde, éclaire tout homme." },
  ];

  const handleNextChapter = () => {
    setChapter(c => c + 1);
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevChapter = () => {
    if (chapter > 1) {
      setChapter(c => c - 1);
      scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getChaptersForBook = (bookName: string) => {
    const book = [...BIBLE_STRUCTURE.OT, ...BIBLE_STRUCTURE.NT].find(b => b.name === bookName);
    return book ? book.chapters : 50;
  };

  return (
    <div className={`h-full flex flex-col relative transition-colors duration-300 ${isDarkMode ? 'bg-[#1a1b26] text-gray-200' : 'bg-[#fffdf8] text-gray-800'}`}>
      
      {/* --- LE RUBAN FIGÉ (Fixed Ribbon) --- */}
      <div 
        onClick={toggleBookmark}
        className="absolute top-[-4px] right-8 z-50 cursor-pointer group active:translate-y-1 transition-transform origin-top"
        style={{ filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.3))' }}
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-red-900/40 z-10"></div>
        <div className={`w-12 h-36 relative flex flex-col items-center pt-6 transition-colors duration-300 ${isBookmarked ? 'bg-red-600' : 'bg-red-500'}`}>
           <div className="absolute top-0 bottom-6 left-1 border-l-2 border-dashed border-red-900/20"></div>
           <div className="absolute top-0 bottom-6 right-1 border-r-2 border-dashed border-red-900/20"></div>
           <div className={`p-2 rounded-full transition-all duration-300 ${isBookmarked ? 'bg-white/20 scale-110' : 'bg-black/10 scale-100'}`}>
              <Bookmark size={20} className="text-white" fill={isBookmarked ? "currentColor" : "none"} />
           </div>
           <div 
             className={`absolute bottom-0 left-0 w-full ${isBookmarked ? 'bg-red-600' : 'bg-red-500'} transition-colors duration-300`}
             style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', height: '20px', marginBottom: '-19px' }}
           />
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
          <div className="absolute top-24 left-1/2 -translate-x-1/2 z-50 bg-gray-900/90 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-xl animate-[fadeIn_0.3s_ease-out]">
              <Check size={14} className="text-green-400" />
              <span className="text-xs font-bold">Marque-page ajouté</span>
          </div>
      )}

      {/* --- HEADER --- */}
      <div className={`absolute top-0 left-0 right-0 z-20 px-4 pt-12 pb-4 backdrop-blur-xl border-b transition-colors ${isDarkMode ? 'bg-[#1a1b26]/80 border-white/10' : 'bg-white/80 border-gray-100'}`}>
        <div className="flex justify-between items-center">
          <button 
            onClick={openSelector}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-heading font-bold text-sm shadow-sm active:scale-95 transition-all ${isDarkMode ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-white text-brand-dark border border-gray-100 hover:bg-gray-50'}`}
          >
            {selectedBook} {chapter} <ChevronDown size={14} className="opacity-60" />
          </button>
          
          <div className="flex items-center gap-1 pr-16">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-full transition-colors ${isDarkMode ? 'text-yellow-400 hover:bg-white/10' : 'text-gray-400 hover:bg-gray-100'}`}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className={`p-2 rounded-full transition-colors ${isDarkMode ? 'text-white hover:bg-white/10' : 'text-gray-600 hover:bg-gray-100'}`}>
              <Search size={20} />
            </button>
            <button 
              onClick={() => setFontSize(prev => prev >= 24 ? 16 : prev + 2)}
              className={`p-2 rounded-full transition-colors ${isDarkMode ? 'text-white hover:bg-white/10' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <Type size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* --- CONTENT AREA --- */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto pt-32 pb-40 px-6 scroll-smooth"
      >
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-8 opacity-0 animate-[fadeIn_0.5s_ease-out_forwards]">
            <span className={`text-xs font-bold uppercase tracking-widest ${isDarkMode ? 'text-brand-purple' : 'text-gray-400'}`}>
              {BIBLE_STRUCTURE.NT.find(b => b.name === selectedBook) ? 'Nouveau Testament' : 'Ancien Testament'}
            </span>
            <h1 className={`font-heading font-bold text-4xl mt-2 ${isDarkMode ? 'text-white' : 'text-brand-dark'}`}>
              {selectedBook} <span className="text-brand-purple">{chapter}</span>
            </h1>
          </div>
          
          <div className={`space-y-6 font-serif leading-8 transition-all`} style={{ fontSize: `${fontSize}px` }}>
            <span className={`float-left text-6xl font-heading font-bold mr-4 -mt-2 leading-[0.8] select-none ${isDarkMode ? 'text-brand-purple' : 'text-brand-gold'}`}>1</span>
            {bibleText.map((v) => {
              const isHighlighted = highlightedVerses.includes(v.verse);
              return (
                <span 
                  key={v.verse} 
                  onClick={() => toggleHighlight(v.verse)}
                  className={`
                    relative inline transition-colors duration-300 cursor-pointer rounded px-1 -mx-1 py-1
                    ${isHighlighted 
                      ? (isDarkMode ? 'bg-brand-purple/30 text-white' : 'bg-yellow-200 text-gray-900') 
                      : 'hover:bg-gray-100/50 dark:hover:bg-white/5'}
                  `}
                >
                  <sup className={`text-[0.6em] font-sans mr-1 select-none opacity-50 font-bold ${isDarkMode ? 'text-brand-blue' : 'text-brand-purple'}`}>{v.verse}</sup>
                  {v.text}{" "}
                </span>
              )
            })}
          </div>
          
          <div className="mt-12 text-center">
             <div className={`w-2 h-2 rounded-full mx-auto mb-2 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
             <p className={`text-sm italic ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`}>Fin du chapitre</p>
          </div>
        </div>
      </div>

      {/* --- FLOATING CONTROLS --- */}
      <div className="absolute bottom-24 left-0 right-0 z-20 flex justify-center pointer-events-none">
        <div className={`
          pointer-events-auto mx-4 w-full max-w-sm backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-2xl p-2 flex items-center justify-between border transition-colors
          ${isDarkMode ? 'bg-[#1f2937]/90 border-gray-700' : 'bg-white/90 border-white'}
        `}>
          <button 
            onClick={handlePrevChapter}
            disabled={chapter <= 1}
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all active:scale-95 ${chapter <= 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-black/5 dark:hover:bg-white/10'} ${isDarkMode ? 'text-white' : 'text-gray-800'}`}
          >
            <ChevronLeft size={24} />
          </button>
          <div className="flex gap-2">
            <button className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all active:scale-95 hover:bg-brand-purple/10 text-brand-purple`}>
              <Share2 size={20} />
            </button>
            <button className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all active:scale-95 hover:bg-brand-gold/10 text-brand-gold`}>
              <MoreHorizontal size={20} />
            </button>
          </div>
          <button 
            onClick={handleNextChapter}
            className={`w-12 h-12 rounded-xl bg-brand-dark text-white flex items-center justify-center shadow-lg shadow-brand-dark/20 transition-all active:scale-95 active:shadow-sm`}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* --- SELECTOR MODAL --- */}
      {isSelectorOpen && (
        <div className={`absolute inset-0 z-50 flex flex-col transition-colors duration-300 ${isDarkMode ? 'bg-[#1a1b26] text-white' : 'bg-[#fffdf8] text-gray-800'}`}>
          {/* Modal Header */}
          <div className={`p-4 pt-12 border-b flex items-center justify-between ${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
            <div className="flex items-center gap-3">
              {selectorStep === 'CHAPTERS' && (
                <button onClick={() => setSelectorStep('BOOKS')} className="p-2 rounded-full hover:bg-gray-500/10">
                   <ArrowLeft size={24} />
                </button>
              )}
              <h2 className="text-xl font-heading font-bold">
                {selectorStep === 'BOOKS' ? 'Choisir un livre' : `${tempSelectedBook} : Chapitres`}
              </h2>
            </div>
            <button onClick={() => setIsSelectorOpen(false)} className="p-2 rounded-full hover:bg-gray-500/10">
              <X size={24} />
            </button>
          </div>

          {/* Modal Content */}
          <div className="flex-1 overflow-y-auto">
            {selectorStep === 'BOOKS' ? (
              <div className="p-4">
                {/* Tabs */}
                <div className={`flex p-1 rounded-xl mb-6 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
                  <button 
                    onClick={() => setCurrentTestamentTab('NT')}
                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${currentTestamentTab === 'NT' ? (isDarkMode ? 'bg-[#1a1b26] text-white shadow' : 'bg-white text-gray-800 shadow') : 'text-gray-500'}`}
                  >
                    Nouveau
                  </button>
                  <button 
                    onClick={() => setCurrentTestamentTab('OT')}
                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${currentTestamentTab === 'OT' ? (isDarkMode ? 'bg-[#1a1b26] text-white shadow' : 'bg-white text-gray-800 shadow') : 'text-gray-500'}`}
                  >
                    Ancien
                  </button>
                </div>
                
                {/* Book Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {BIBLE_STRUCTURE[currentTestamentTab].map((book) => (
                    <button
                      key={book.name}
                      onClick={() => handleBookSelect(book.name)}
                      className={`p-4 rounded-xl text-left font-bold transition-all active:scale-95 ${
                        selectedBook === book.name 
                          ? 'bg-brand-purple text-white shadow-lg shadow-brand-purple/20 ring-2 ring-brand-purple ring-offset-2' 
                          : (isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100 border border-gray-100 shadow-sm')
                      }`}
                    >
                      {book.name}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-4">
                {/* Chapter Grid */}
                <div className="grid grid-cols-5 gap-3">
                  {Array.from({ length: getChaptersForBook(tempSelectedBook) }, (_, i) => i + 1).map((chapNum) => (
                    <button
                      key={chapNum}
                      onClick={() => handleChapterSelect(chapNum)}
                      className={`aspect-square rounded-xl flex items-center justify-center font-bold text-lg transition-all active:scale-95 ${
                        (selectedBook === tempSelectedBook && chapter === chapNum)
                          ? 'bg-brand-purple text-white shadow-lg'
                          : (isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100 border border-gray-100 shadow-sm')
                      }`}
                    >
                      {chapNum}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};