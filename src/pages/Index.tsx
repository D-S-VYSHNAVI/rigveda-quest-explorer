import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sidebar } from '@/components/Sidebar';
import { SearchBar } from '@/components/SearchBar';
import { HymnViewer } from '@/components/HymnViewer';
import { Quiz } from '@/components/Quiz';
import { BookOpen, Brain } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import rigVedaData from '@/data/rigveda.json';

const Index = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedHymn, setSelectedHymn] = useState<{ mandala: number; hymn: number } | null>(null);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const isMobile = useIsMobile();

  const currentHymn = useMemo(() => {
    if (!selectedHymn) return null;
    return rigVedaData.find(
      hymn => hymn.mandala === selectedHymn.mandala && hymn.hymn === selectedHymn.hymn
    ) || null;
  }, [selectedHymn]);

  const handleHymnSelect = (mandala: number, hymn: number) => {
    setSelectedHymn({ mandala, hymn });
  };

  return (
    <div className="min-h-screen bg-gradient-secondary">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border-b border-border shadow-soft sticky top-0 z-30"
      >
        <div className="px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-foreground">
                Rig Veda Explorer
              </h1>
              {!isMobile && (
                <p className="text-sm text-muted-foreground font-ui">
                  Ancient wisdom meets modern exploration
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <SearchBar 
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />
            
            <Button
              onClick={() => setIsQuizOpen(true)}
              className="font-ui bg-gradient-primary hover:bg-primary-hover shadow-soft"
            >
              <Brain className="mr-2 h-4 w-4" />
              Start Quiz
            </Button>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className={isMobile ? '' : 'flex-shrink-0'}
        >
          <Sidebar
            rigVedaData={rigVedaData}
            selectedHymn={selectedHymn}
            onHymnSelect={handleHymnSelect}
            searchTerm={searchTerm}
          />
        </motion.div>

        {/* Main Panel */}
        <motion.main
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className={`flex-1 ${isMobile ? 'ml-0' : ''}`}
        >
          <HymnViewer
            hymn={currentHymn}
            searchTerm={searchTerm}
          />
        </motion.main>
      </div>

      {/* Quiz Modal */}
      <Quiz
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
      />
    </div>
  );
};

export default Index;