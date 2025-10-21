import { MessageSquare, Video, CheckCircle2, BarChart3, Mic, Zap, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';

interface HomePageProps {
  onNavigate: (page: 'chat' | 'roleplay') => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/30 pb-20 md:pb-0">
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-20">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary text-primary-foreground rounded-3xl shadow-lg mb-6">
            <Zap className="w-10 h-10" />
          </div>
          <h1 className="mb-4">AI English Tutor</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tingkatkan kemampuan bahasa Inggris Anda dengan AI tutor interaktif. 
            Evaluasi pronunciation & fluency secara otomatis dengan teknologi terkini.
          </p>
        </div>

        {/* Learning Modes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {/* Chat Mode */}
          <div className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-all">
            <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6">
              <MessageSquare className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="mb-3">Chat Mode</h2>
            <p className="text-muted-foreground mb-6">
              Latihan menulis dengan analisis grammar otomatis. Dapatkan koreksi dan saran perbaikan instan.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Grammar correction & suggestions</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Vocabulary enhancement</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Real-time feedback</span>
              </li>
            </ul>
            <Button
              onClick={() => onNavigate('chat')}
              className="w-full py-6 rounded-xl shadow-md hover:shadow-lg"
            >
              Start Chat Mode
            </Button>
          </div>

          {/* Roleplay Mode */}
          <div className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-all border-2 border-primary/20">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                <Video className="w-8 h-8 text-primary" />
              </div>
              <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full text-xs">Featured</span>
            </div>
            <h2 className="mb-3">Roleplay Mode</h2>
            <p className="text-muted-foreground mb-6">
              Video call dengan AI tutor. Evaluasi pronunciation & fluency secara real-time seperti SpeechAce.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Pronunciation scoring</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Fluency analysis</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Detailed phoneme feedback</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Speech replay & comparison</span>
              </li>
            </ul>
            <Button
              onClick={() => onNavigate('roleplay')}
              className="w-full py-6 rounded-xl shadow-md hover:shadow-lg bg-primary"
            >
              Start Roleplay Mode
            </Button>
          </div>
        </div>

        {/* Features Highlight */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-md">
          <div className="flex items-center gap-3 mb-8">
            <BarChart3 className="w-8 h-8 text-primary" />
            <h2>Evaluasi Pronunciation & Fluency Otomatis</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Mic className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="mb-2">Real-time Analysis</h4>
              <p className="text-muted-foreground">Analisis pronunciation dan fluency secara langsung</p>
            </div>
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="mb-2">Detailed Feedback</h4>
              <p className="text-muted-foreground">Feedback spesifik untuk setiap fonem dan intonasi</p>
            </div>
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="mb-2">Progress Tracking</h4>
              <p className="text-muted-foreground">Pantau perkembangan dari waktu ke waktu</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
