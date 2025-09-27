'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Video, FileText, Loader2, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  adjustLearningPath,
  type AdjustLearningPathOutput,
} from '@/ai/flows/adaptive-learning-path';
import { useToast } from '@/hooks/use-toast';

const initialPlan: AdjustLearningPathOutput = {
  suggestedTopics: [
    'Psicometría',
    'Matemáticas',
    'Bases Biológicas de la Conducta',
  ],
  suggestedResources: [
    'Videos sobre el Sistema Nervioso',
    'Guía de Álgebra en PDF',
    'Ejercicios de práctica sobre Psicometría',
  ],
  weeklyStudyPlan: `¡Bienvenida a tu plan de estudio!

Este es un plan de ejemplo para que te des una idea. Haz clic en "Ajustar Plan con IA" para generar un plan personalizado basado en tus preferencias y rendimiento.

**Lunes:**
- **Mañana (9am - 11am):**
  - Ver video sobre "Bases Biológicas de la Conducta" (45 min).
  - Hacer un mapa mental de los conceptos clave (30 min).
  - Repasar notas (15 min).
- **Tarde (3pm - 4pm):**
  - Realizar 10 ejercicios de práctica de Álgebra.

**Miércoles:**
- **Mañana (10am - 12pm):**
  - Leer el capítulo de "Psicometría" de la guía oficial (60 min).
  - Hacer un examen rápido sobre el tema (30 min).

**Viernes:**
- **Tarde (4pm - 6pm):**
  - Simulación de examen de práctica completo (120 min).`,
};

export default function PlanPage() {
  const [studyPlan, setStudyPlan] =
    useState<AdjustLearningPathOutput>(initialPlan);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAdjustPlan = async () => {
    setIsLoading(true);
    toast({
      title: 'Adaptando tu plan de estudio...',
      description:
        'La IA está analizando tu perfil para crear el plan perfecto para ti.',
    });

    try {
      const onboardingDataRaw = localStorage.getItem('onboardingData');
      if (!onboardingDataRaw) {
        toast({
          variant: 'destructive',
          title: 'Faltan tus preferencias',
          description:
            'Por favor, completa la encuesta inicial para generar un plan.',
        });
        setIsLoading(false);
        return;
      }
      const onboardingData = JSON.parse(onboardingDataRaw);

      // Mock performance data. In a real app, this would come from exam results.
      const performanceData = {
        'Psicología General': 78,
        'Procesos Psicológicos Básicos': 85,
        Psicometría: 65,
        'Bases Biológicas de la Conducta': 72,
        Español: 90,
        Matemáticas: 68,
      };

      const input = {
        performanceData,
        learningStyle: onboardingData.learningStyle,
        resourcePreferences: onboardingData.resources,
        availableTime: onboardingData.availableHours,
        studyGoal:
          'Aprobar el examen de admisión de Psicología de la UANL (EXANI-II y FAPSI) con una alta calificación.',
      };

      const newPlan = await adjustLearningPath(input);

      setStudyPlan(newPlan);
      toast({
        title: '¡Plan de estudio actualizado!',
        description: 'Tu nuevo plan semanal está listo. ¡A estudiar!',
      });
    } catch (error) {
      console.error('Error adjusting study plan:', error);
      toast({
        variant: 'destructive',
        title: 'Error al generar el plan',
        description:
          'Hubo un problema con la IA. Por favor, intenta de nuevo más tarde.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getIcon = (resource: string) => {
    const lowerCaseResource = resource.toLowerCase();
    if (lowerCaseResource.includes('video')) {
      return <Video className="h-5 w-5 text-pink-500" />;
    }
    if (
      lowerCaseResource.includes('pdf') ||
      lowerCaseResource.includes('leer') ||
      lowerCaseResource.includes('guía')
    ) {
      return <BookOpen className="h-5 w-5 text-blue-500" />;
    }
    if (
      lowerCaseResource.includes('ejercicio') ||
      lowerCaseResource.includes('práctica') ||
      lowerCaseResource.includes('examen')
    ) {
      return <FileText className="h-5 w-5 text-green-500" />;
    }
    return <Wand2 className="h-5 w-5 text-gray-400" />;
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Tu Plan de Estudio Personalizado</h1>
          <p className="text-muted-foreground">
            Organizado por IA para maximizar tu rendimiento.
          </p>
        </div>
        <Button onClick={handleAdjustPlan} disabled={isLoading} size="lg">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Ajustando...
            </>
          ) : (
            <>
              <Wand2 className="mr-2 h-4 w-4" />
              Ajustar Plan con IA
            </>
          )}
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Temas de Enfoque</CardTitle>
              <CardDescription>Áreas a priorizar esta semana.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {studyPlan?.suggestedTopics.map((topic) => (
                <Badge key={topic} variant="outline" className="text-sm px-3 py-1">
                  {topic}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recursos Sugeridos</CardTitle>
              <CardDescription>Materiales adaptados a tu estilo.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {studyPlan?.suggestedResources.map((resource, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-muted">
                    {getIcon(resource)}
                  </div>
                  <p className="text-sm font-medium">{resource}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Plan Semanal Detallado</CardTitle>
              <CardDescription>
                Tu guía día a día para alcanzar el éxito.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className="text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed"
              >
                {studyPlan?.weeklyStudyPlan}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
