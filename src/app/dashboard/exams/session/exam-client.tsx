'use client'

import type { GeneratePersonalizedExamOutput } from '@/ai/flows/personalized-practice-exams';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, XCircle, Clock, Award } from 'lucide-react';

type AnswerState = 'unanswered' | 'correct' | 'incorrect';

export function ExamClient() {
  const router = useRouter();
  const [examData, setExamData] = useState<GeneratePersonalizedExamOutput | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [answerStates, setAnswerStates] = useState<AnswerState[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const storedExam = localStorage.getItem('currentExam');
    if (storedExam) {
      const parsedExam: GeneratePersonalizedExamOutput = JSON.parse(storedExam);
      setExamData(parsedExam);
      setUserAnswers(Array(parsedExam.examQuestions.length).fill(''));
      setAnswerStates(Array(parsedExam.examQuestions.length).fill('unanswered'));
    } else {
      router.push('/dashboard/exams');
    }
  }, [router]);

  if (!examData) {
    return (
      <div className="flex justify-center items-center h-96">
        <p>Cargando examen...</p>
      </div>
    );
  }

  const currentQuestion = examData.examQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / examData.examQuestions.length) * 100;

  const handleAnswer = () => {
    const isCorrect = selectedAnswer.toLowerCase().trim() === currentQuestion.answer.toLowerCase().trim();
    const newAnswerStates = [...answerStates];
    newAnswerStates[currentQuestionIndex] = isCorrect ? 'correct' : 'incorrect';
    setAnswerStates(newAnswerStates);
    if(isCorrect) setScore(s => s + 1);

    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestionIndex] = selectedAnswer;
    setUserAnswers(newUserAnswers);
  };
  
  const handleNext = () => {
    setSelectedAnswer('');
    if (currentQuestionIndex < examData.examQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  }

  const renderQuestion = () => {
    const isAnswered = answerStates[currentQuestionIndex] !== 'unanswered';
    const answerState = answerStates[currentQuestionIndex];

    const renderOptions = (options: string[]) => (
      <RadioGroup
        value={selectedAnswer}
        onValueChange={setSelectedAnswer}
        disabled={isAnswered}
        className="space-y-2"
      >
        {options.map((option, idx) => (
          <div key={idx} className="flex items-center space-x-2">
            <RadioGroupItem value={option} id={`q${currentQuestionIndex}-o${idx}`} />
            <Label htmlFor={`q${currentQuestionIndex}-o${idx}`}>{option}</Label>
          </div>
        ))}
      </RadioGroup>
    );

    switch (currentQuestion.questionType) {
      case 'multiple_choice':
        // Assuming options are part of questionText for now, as AI doesn't separate them.
        const parts = currentQuestion.questionText.split('\n').filter(p => p.trim() !== '');
        const questionText = parts[0];
        const options = parts.slice(1);
        return (
            <div>
                <p className="mb-4">{questionText}</p>
                {renderOptions(options)}
            </div>
        );
      case 'true_false':
        return renderOptions(['Verdadero', 'Falso']);
      case 'short_answer':
        return (
          <Input 
            value={selectedAnswer}
            onChange={(e) => setSelectedAnswer(e.target.value)}
            disabled={isAnswered}
            placeholder="Escribe tu respuesta aquí"
          />
        );
      default:
        return <p>Tipo de pregunta no soportado.</p>;
    }
  };
  
  if (isFinished) {
    const finalScore = (score / examData.examQuestions.length) * 100;
    return (
        <Card className="max-w-2xl mx-auto mt-8 text-center">
            <CardHeader>
                <div className="mx-auto bg-primary/20 text-primary p-4 rounded-full w-fit mb-4">
                    <Award className="h-10 w-10" />
                </div>
                <CardTitle className="text-3xl">¡Examen Completado!</CardTitle>
                <CardDescription>Este es un gran paso en tu preparación.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-lg">Tu puntaje final es:</p>
                <p className={`text-6xl font-bold ${finalScore >= 70 ? 'text-green-600' : 'text-destructive'}`}>
                    {finalScore.toFixed(1)}%
                </p>
                <p className="text-muted-foreground">{score} de {examData.examQuestions.length} respuestas correctas.</p>
            </CardContent>
            <CardFooter className="flex-col gap-4">
                <Button onClick={() => router.push('/dashboard/exams')}>Crear otro examen</Button>
                <Button variant="outline" onClick={() => router.push('/dashboard')}>Volver al Dashboard</Button>
            </CardFooter>
        </Card>
    );
  }

  const isAnswered = answerStates[currentQuestionIndex] !== 'unanswered';

  return (
    <Card className="max-w-3xl mx-auto mt-4">
      <CardHeader>
        <div className="flex justify-between items-center mb-2">
            <CardTitle>Pregunta {currentQuestionIndex + 1} de {examData.examQuestions.length}</CardTitle>
            <Badge variant="secondary" className="gap-2"><Clock className="h-4 w-4"/> 25:00</Badge>
        </div>
        <Progress value={progress} />
        <CardDescription className="pt-2">Tema: {currentQuestion.topic}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-lg font-medium">{renderQuestion()}</div>
        {isAnswered && (
             <Alert variant={answerStates[currentQuestionIndex] === 'correct' ? 'default' : 'destructive'} className={answerStates[currentQuestionIndex] === 'correct' ? 'bg-green-100 dark:bg-green-900' : ''}>
                {answerStates[currentQuestionIndex] === 'correct' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                <AlertTitle>
                    {answerStates[currentQuestionIndex] === 'correct' ? '¡Correcto!' : 'Incorrecto'}
                </AlertTitle>
                <AlertDescription>
                    La respuesta correcta es: <strong>{currentQuestion.answer}</strong>
                </AlertDescription>
            </Alert>
        )}
      </CardContent>
      <CardFooter className="flex justify-end">
        {isAnswered ? (
            <Button onClick={handleNext}>
                {currentQuestionIndex === examData.examQuestions.length - 1 ? 'Finalizar Examen' : 'Siguiente'}
            </Button>
        ) : (
            <Button onClick={handleAnswer} disabled={!selectedAnswer}>Revisar Respuesta</Button>
        )}
      </CardFooter>
    </Card>
  );
}
