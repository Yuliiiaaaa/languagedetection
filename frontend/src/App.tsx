import { useState, useCallback } from 'react';
import { Upload, History } from 'lucide-react';
import { AuthForm } from './components/AuthForm';
import { HistoryPage } from './components/HistoryPage';

type PageState = 'upload' | 'analyzing' | 'result' | 'auth' | 'history';

interface LanguageResult {
  language: string;
  script: string;
  detectedText: string;
}

interface User {
  username: string;
  email: string;
}

interface HistoryItem {
  id: string;
  image: string;
  language: string;
  detectedText: string;
  timestamp: Date;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageState>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [result, setResult] = useState<LanguageResult | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Mock language detection results
  const mockResults: LanguageResult[] = [
    {
      language: 'Японский язык',
      script: '日本語',
      detectedText: 'こんにちは 世界'
    },
    {
      language: 'Китайский язык',
      script: '中文',
      detectedText: '你好 世界'
    },
    {
      language: 'Арабский язык',
      script: 'العربية',
      detectedText: 'مرحبا بالعالم'
    },
    {
      language: 'Корейский язык',
      script: '한국어',
      detectedText: '안녕하세요 세계'
    },
    {
      language: 'Русский язык',
      script: 'Кириллица',
      detectedText: 'Привет мир'
    },
    {
      language: 'Греческий язык',
      script: 'Ελληνικά',
      detectedText: 'Γεια σου κόσμε'
    }
  ];

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      handleFileSelect(file);
    }
  }, [handleFileSelect]);

  const startAnalysis = useCallback(() => {
    if (!selectedFile) return;

    setCurrentPage('analyzing');

    // Simulate analysis
    setTimeout(() => {
      const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)];
      setResult(randomResult);
      
      // Add to history if user is logged in
      if (user && imagePreview) {
        const newHistoryItem: HistoryItem = {
          id: Date.now().toString(),
          image: imagePreview,
          language: randomResult.language,
          detectedText: randomResult.detectedText,
          timestamp: new Date()
        };
        setHistory(prev => [newHistoryItem, ...prev]);
      }
      
      setCurrentPage('result');
    }, 2500);
  }, [selectedFile, user, imagePreview]);

  const resetApp = useCallback(() => {
    setCurrentPage('upload');
    setSelectedFile(null);
    setImagePreview(null);
    setResult(null);
    setIsDragging(false);
  }, []);

  const handleLogin = useCallback((email: string, password: string) => {
    // Mock login
    setUser({
      username: email.split('@')[0],
      email: email
    });
    setCurrentPage('upload');
  }, []);

  const handleRegister = useCallback((username: string, email: string, password: string) => {
    // Mock registration
    setUser({
      username: username,
      email: email
    });
    setCurrentPage('upload');
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
    setHistory([]);
    resetApp();
  }, [resetApp]);

  const goToAuth = useCallback(() => {
    setCurrentPage('auth');
  }, []);

  const goToHistory = useCallback(() => {
    setCurrentPage('history');
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      
      {/* Header */}
      <header className="pt-12 pb-8 px-6">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button 
            onClick={resetApp}
            className="text-neutral-900 tracking-tight transition-opacity hover:opacity-60"
          >
            Определитель языка
          </button>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <button
                  onClick={goToHistory}
                  className="flex items-center gap-2 text-neutral-600 tracking-tight transition-colors hover:text-neutral-900"
                >
                  <History size={18} />
                  История
                </button>
                <button
                  onClick={handleLogout}
                  className="text-neutral-600 tracking-tight transition-colors hover:text-neutral-900"
                >
                  Выйти
                </button>
              </>
            ) : (
              <button
                onClick={goToAuth}
                className="px-6 py-2 border border-neutral-300 rounded text-neutral-700 tracking-tight transition-all hover:border-neutral-900 hover:text-neutral-900"
              >
                Авторизация
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 pb-24">
        <div className="w-full max-w-2xl">
          
          {/* Auth Page */}
          {currentPage === 'auth' && (
            <div className="animate-fadeIn flex justify-center">
              <AuthForm onLogin={handleLogin} onRegister={handleRegister} />
            </div>
          )}

          {/* History Page */}
          {currentPage === 'history' && (
            <HistoryPage history={history} onBack={resetApp} />
          )}

          {/* Page 1: Upload */}
          {currentPage === 'upload' && (
            <div className="animate-fadeIn">
              {/* Upload Zone */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className="relative border-2 border-dashed rounded transition-all duration-200 mb-8"
                style={{
                  borderColor: isDragging ? '#171717' : (selectedFile ? '#737373' : '#e5e5e5'),
                  backgroundColor: isDragging ? '#fafafa' : 'transparent',
                  minHeight: '320px'
                }}
              >
                <label className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileInput}
                    className="hidden"
                  />
                  
                  {!selectedFile ? (
                    <>
                      <Upload 
                        size={56} 
                        strokeWidth={1.5}
                        className="text-neutral-400 mb-6"
                      />
                      <div className="text-neutral-500 tracking-tight">
                        Перетащите изображение или нажмите для выбора
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full p-8 flex items-center justify-center">
                      {imagePreview && (
                        <img 
                          src={imagePreview} 
                          alt="Preview" 
                          className="max-w-full max-h-64 object-contain rounded"
                        />
                      )}
                    </div>
                  )}
                </label>
              </div>

              {/* Action Button */}
              <div className="flex justify-center">
                <button
                  onClick={startAnalysis}
                  disabled={!selectedFile}
                  className="px-12 py-4 rounded transition-all duration-200 tracking-tight"
                  style={{
                    backgroundColor: selectedFile ? '#171717' : '#f5f5f5',
                    color: selectedFile ? '#ffffff' : '#a3a3a3',
                    cursor: selectedFile ? 'pointer' : 'not-allowed'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedFile) {
                      e.currentTarget.style.backgroundColor = '#0a0a0a';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedFile) {
                      e.currentTarget.style.backgroundColor = '#171717';
                    }
                  }}
                >
                  Определить язык
                </button>
              </div>
            </div>
          )}

          {/* Page 2: Analyzing */}
          {currentPage === 'analyzing' && (
            <div className="animate-fadeIn flex flex-col items-center justify-center min-h-[400px]">
              {/* Animated Progress Dots */}
              <div className="mb-8 flex gap-3">
                <div 
                  className="w-3 h-3 rounded-full bg-neutral-900 animate-bounce"
                  style={{ animationDelay: '0ms' }}
                />
                <div 
                  className="w-3 h-3 rounded-full bg-neutral-900 animate-bounce"
                  style={{ animationDelay: '150ms' }}
                />
                <div 
                  className="w-3 h-3 rounded-full bg-neutral-900 animate-bounce"
                  style={{ animationDelay: '300ms' }}
                />
              </div>

              <div className="text-neutral-900 tracking-tight mb-2">
                Анализируем изображение
              </div>
              <div className="text-neutral-500 tracking-tight">
                Распознавание символов и языка
              </div>
            </div>
          )}

          {/* Page 3: Result */}
          {currentPage === 'result' && result && (
            <div className="animate-fadeIn">
              {/* Image Preview */}
              {imagePreview && (
                <div className="mb-12 flex justify-center">
                  <div className="rounded overflow-hidden border border-neutral-200">
                    <img 
                      src={imagePreview} 
                      alt="Analyzed" 
                      className="max-w-full max-h-48 object-contain"
                    />
                  </div>
                </div>
              )}

              {/* Result */}
              <div className="mb-12 text-center">
                <div className="mb-2 text-neutral-500 tracking-tight">
                  Обнаружен язык
                </div>
                <h2 className="text-4xl text-neutral-900 tracking-tight mb-8">
                  {result.language}
                </h2>
                
                {/* Detected Characters */}
                <div className="inline-block px-8 py-6 bg-neutral-50 rounded border border-neutral-200">
                  <div className="text-neutral-500 mb-3 tracking-tight">
                    Распознанные символы
                  </div>
                  <div 
                    className="text-3xl text-neutral-900 tracking-tight"
                    style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
                  >
                    {result.detectedText}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="flex justify-center">
                <button
                  onClick={resetApp}
                  className="px-12 py-4 bg-neutral-900 text-white rounded transition-all duration-200 tracking-tight hover:bg-neutral-800"
                >
                  Новый анализ
                </button>
              </div>
            </div>
          )}

        </div>
      </main>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        .animate-bounce {
          animation: bounce 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
