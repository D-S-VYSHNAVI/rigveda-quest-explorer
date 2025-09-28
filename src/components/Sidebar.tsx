import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';

interface SidebarProps {
  rigVedaData: Array<{
    mandala: number;
    hymn: number;
    title: string;
    text: string;
  }>;
  selectedHymn: { mandala: number; hymn: number } | null;
  onHymnSelect: (mandala: number, hymn: number) => void;
  searchTerm: string;
}

export function Sidebar({ rigVedaData, selectedHymn, onHymnSelect, searchTerm }: SidebarProps) {
  const [expandedMandala, setExpandedMandala] = useState<number | null>(1);
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();

  // Group hymns by mandala
  const mandalaGroups = rigVedaData.reduce((acc, hymn) => {
    if (!acc[hymn.mandala]) {
      acc[hymn.mandala] = [];
    }
    acc[hymn.mandala].push(hymn);
    return acc;
  }, {} as Record<number, typeof rigVedaData>);

  const mandalas = Object.keys(mandalaGroups).map(Number).sort();

  const toggleMandala = (mandala: number) => {
    setExpandedMandala(expandedMandala === mandala ? null : mandala);
  };

  const handleHymnClick = (mandala: number, hymn: number) => {
    onHymnSelect(mandala, hymn);
    if (isMobile) {
      setIsOpen(false);
    }
  };

  const filterHymns = (hymns: typeof rigVedaData) => {
    if (!searchTerm) return hymns;
    return hymns.filter(hymn => 
      hymn.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hymn.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const sidebarContent = (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <h2 className="font-display text-lg font-semibold text-foreground">Mandalas</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        {mandalas.map((mandala) => {
          const hymns = mandalaGroups[mandala];
          const filteredHymns = filterHymns(hymns);
          const hasMatchingHymns = filteredHymns.length > 0;
          
          if (searchTerm && !hasMatchingHymns) return null;

          return (
            <div key={mandala} className="mb-2">
              <Button
                variant="ghost"
                onClick={() => toggleMandala(mandala)}
                className="w-full justify-between p-3 h-auto font-ui font-medium hover:bg-accent transition-smooth"
              >
                <span>Mandala {mandala}</span>
                <motion.div
                  animate={{ rotate: expandedMandala === mandala ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.div>
              </Button>
              
              <AnimatePresence>
                {expandedMandala === mandala && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="ml-4 mt-2 space-y-1">
                      {filteredHymns.map((hymn) => {
                        const isSelected = selectedHymn?.mandala === hymn.mandala && 
                                         selectedHymn?.hymn === hymn.hymn;
                        
                        return (
                          <motion.button
                            key={`${hymn.mandala}-${hymn.hymn}`}
                            onClick={() => handleHymnClick(hymn.mandala, hymn.hymn)}
                            whileHover={{ x: 4 }}
                            className={`w-full text-left p-2 rounded-md text-sm transition-smooth font-ui ${
                              isSelected
                                ? 'bg-gradient-primary text-primary-foreground shadow-soft'
                                : 'hover:bg-accent text-muted-foreground hover:text-accent-foreground'
                            }`}
                          >
                            <div className="font-medium">Hymn {hymn.hymn}</div>
                            <div className="text-xs opacity-80 truncate">{hymn.title}</div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <>
        <Button
          onClick={() => setIsOpen(true)}
          variant="outline"
          size="icon"
          className="fixed top-4 left-4 z-50 lg:hidden bg-card shadow-medium"
        >
          <Menu className="h-4 w-4" />
        </Button>
        
        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                onClick={() => setIsOpen(false)}
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed left-0 top-0 h-full w-80 bg-card border-r border-border z-50 lg:hidden shadow-strong"
              >
                <div className="p-4 border-b border-border flex justify-between items-center">
                  <h2 className="font-display text-lg font-semibold">Mandalas</h2>
                  <Button
                    onClick={() => setIsOpen(false)}
                    variant="ghost"
                    size="icon"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                {sidebarContent}
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <aside className="w-80 h-full bg-card border-r border-border shadow-soft">
      {sidebarContent}
    </aside>
  );
}