import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { X, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import quizData from '@/data/quiz.json';

interface QuizProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export function Quiz({ isOpen, onClose }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const questions: Question[] = quizData;

  useEffect(() => {
    if (isOpen) {
      resetQuiz();
    }
  }, [isOpen]);

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setAnsweredQuestions(new Array(questions.length).fill(false));
    setQuizCompleted(false);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (showExplanation) return;
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    const isCorrect = answerIndex === questions[currentQuestion].correct;
    if (isCorrect) {
      setScore(score + 1);
    }
    
    const newAnswered = [...answeredQuestions];
    newAnswered[currentQuestion] = true;
    setAnsweredQuestions(newAnswered);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const getScoreEmoji = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 90) return '🎉';
    if (percentage >= 70) return '👏';
    if (percentage >= 50) return '👍';
    return '😅';
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 90) return 'Excellent! You have deep knowledge of the Rig Veda!';
    if (percentage >= 70) return 'Great job! You know your way around the ancient texts!';
    if (percentage >= 50) return 'Good effort! Keep exploring the sacred hymns!';
    return 'Keep learning! The wisdom of the Rig Veda awaits you!';
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-2xl"
        >
          {quizCompleted ? (
            <Card className="shadow-strong border-border bg-card">
              <CardHeader className="text-center pb-4">
                <div className="text-6xl mb-4">{getScoreEmoji()}</div>
                <CardTitle className="text-2xl font-display font-bold">
                  Quiz Complete!
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">
                    {score}/{questions.length}
                  </div>
                  <p className="text-lg font-ui text-muted-foreground">
                    {getScoreMessage()}
                  </p>
                </div>
                
                <div className="flex gap-3 justify-center">
                  <Button 
                    onClick={resetQuiz}
                    variant="outline"
                    className="font-ui"
                  >
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Try Again
                  </Button>
                  <Button 
                    onClick={onClose}
                    className="font-ui bg-gradient-primary hover:bg-primary-hover"
                  >
                    Continue Exploring
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="shadow-strong border-border bg-card">
              <CardHeader>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="outline" className="font-ui">
                        Question {currentQuestion + 1} of {questions.length}
                      </Badge>
                      <Badge variant="outline" className="font-ui">
                        Score: {score}
                      </Badge>
                    </div>
                    <Progress 
                      value={((currentQuestion + 1) / questions.length) * 100} 
                      className="h-2"
                    />
                  </div>
                  <Button
                    onClick={onClose}
                    variant="ghost"
                    size="icon"
                    className="ml-4"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                
                <CardTitle className="text-xl font-display leading-relaxed">
                  {questions[currentQuestion].question}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {questions[currentQuestion].options.map((option, index) => {
                    let buttonVariant: "outline" | "default" | "destructive" = "outline";
                    let icon = null;
                    
                    if (showExplanation) {
                      if (index === questions[currentQuestion].correct) {
                        buttonVariant = "default";
                        icon = <CheckCircle className="ml-2 h-4 w-4" />;
                      } else if (index === selectedAnswer && index !== questions[currentQuestion].correct) {
                        buttonVariant = "destructive";
                        icon = <XCircle className="ml-2 h-4 w-4" />;
                      }
                    }
                    
                    return (
                      <motion.div
                        key={index}
                        whileHover={{ scale: showExplanation ? 1 : 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button
                          onClick={() => handleAnswerSelect(index)}
                          variant={buttonVariant}
                          className="w-full justify-between text-left h-auto p-4 font-ui"
                          disabled={showExplanation}
                        >
                          <span>{option}</span>
                          {icon}
                        </Button>
                      </motion.div>
                    );
                  })}
                </div>
                
                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="mt-6 p-4 bg-accent rounded-lg border border-border"
                    >
                      <h4 className="font-ui font-semibold mb-2 text-accent-foreground">
                        Explanation:
                      </h4>
                      <p className="text-sm text-accent-foreground/80 mb-4">
                        {questions[currentQuestion].explanation}
                      </p>
                      <Button 
                        onClick={handleNext}
                        className="w-full font-ui bg-gradient-primary hover:bg-primary-hover"
                      >
                        {currentQuestion < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}