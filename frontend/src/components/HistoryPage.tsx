interface HistoryItem {
  id: string;
  image: string;
  language: string;
  detectedText: string;
  timestamp: Date;
}

interface HistoryPageProps {
  history: HistoryItem[];
  onBack: () => void;
}

export function HistoryPage({ history, onBack }: HistoryPageProps) {
  return (
    <div className="animate-fadeIn">
      <div className="mb-12">
        <button
          onClick={onBack}
          className="text-neutral-600 tracking-tight transition-colors hover:text-neutral-900 mb-4"
        >
          ← Назад
        </button>
        <h1 className="text-neutral-900 tracking-tight mb-2">
          История запросов
        </h1>
        <p className="text-neutral-500 tracking-tight">
          Все ваши проанализированные изображения
        </p>
      </div>

      {history.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-neutral-400 tracking-tight">
            История пуста
          </div>
          <div className="text-neutral-400 tracking-tight mt-2">
            Загрузите изображение для анализа
          </div>
        </div>
      ) : (
        <div className="grid gap-6">
          {history.map((item) => (
            <div
              key={item.id}
              className="border border-neutral-200 rounded overflow-hidden transition-all duration-200 hover:shadow-md"
            >
              <div className="grid md:grid-cols-[200px_1fr] gap-6 p-6">
                {/* Image Preview */}
                <div className="flex items-center justify-center bg-neutral-50 rounded overflow-hidden">
                  <img
                    src={item.image}
                    alt="History item"
                    className="w-full h-32 object-contain"
                  />
                </div>

                {/* Info */}
                <div className="flex flex-col justify-center">
                  <div className="text-neutral-500 tracking-tight mb-2">
                    {new Date(item.timestamp).toLocaleDateString('ru-RU', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                  <div className="text-xl text-neutral-900 tracking-tight mb-3">
                    {item.language}
                  </div>
                  <div
                    className="text-neutral-600 tracking-tight"
                    style={{ fontFamily: 'Monaco, Consolas, "Courier New", monospace' }}
                  >
                    {item.detectedText}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
