import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface HymnViewerProps {
  hymn: {
    mandala: number;
    hymn: number;
    title: string;
    text: string;
  } | null;
  searchTerm: string;
}

export function HymnViewer({ hymn, searchTerm }: HymnViewerProps) {
  const highlightText = (text: string, term: string) => {
    if (!term) return text;
    
    const regex = new RegExp(`(${term})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => {
      if (part.toLowerCase() === term.toLowerCase()) {
        return (
          <span key={index} className="search-highlight rounded px-1">
            {part}
          </span>
        );
      }
      return part;
    });
  };

  if (!hymn) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="mb-4">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-primary flex items-center justify-center">
              <span className="text-2xl text-primary-foreground">🕉️</span>
            </div>
          </div>
          <h2 className="text-2xl font-display font-semibold mb-2 text-foreground">
            Welcome to Rig Veda Explorer
          </h2>
          <p className="text-muted-foreground font-ui max-w-md">
            Select a hymn from the sidebar to begin exploring the ancient wisdom of the Rig Veda.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      key={`${hymn.mandala}-${hymn.hymn}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex-1 p-6 overflow-y-auto"
    >
      <Card className="max-w-4xl mx-auto shadow-medium border-border bg-gradient-secondary">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3 mb-3">
            <Badge variant="outline" className="font-ui font-medium">
              Mandala {hymn.mandala}
            </Badge>
            <Badge variant="outline" className="font-ui font-medium">
              Hymn {hymn.hymn}
            </Badge>
          </div>
          <CardTitle className="text-2xl font-display font-bold text-foreground">
            {highlightText(hymn.title, searchTerm)}
          </CardTitle>
        </CardHeader>
        
        <CardContent>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="hymn-text leading-relaxed"
          >
            {highlightText(hymn.text, searchTerm)}
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="mt-6 pt-4 border-t border-border"
          >
            <p className="text-sm text-muted-foreground font-ui italic">
              This hymn from Mandala {hymn.mandala} represents one of the earliest recorded 
              spiritual texts in human history, part of the foundational literature of Hinduism.
            </p>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}