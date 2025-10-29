import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const QuickCaptureButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/quick-capture')}
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary-500 text-white shadow-lg shadow-primary-500/30 hover:bg-primary-600 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-200 flex items-center justify-center active:scale-95"
      aria-label="Quick Capture"
    >
      <Plus className="w-6 h-6 md:w-7 md:h-7" strokeWidth={2.5} />
    </button>
  );
};
