'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { toast } from '@/hooks/use-toast';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { generatePersonalizedExam } from '@/ai/flows/personalized-practice-exams';

const topics = [
    { id: 'Psicología General', label: 'Psicología General' },
    { id: 'Procesos Psicológicos Básicos', label: 'Procesos Psicológicos Básicos' },
    { id: 'Psicometría', label: 'Psicometría' },
    { id: 'Bases Biológicas de la Conducta', label: 'Bases Biológicas de la Conducta' },
    { id: 'Español', label: 'Español' },
    { id: 'Matemáticas', label: 'Matemáticas' },
] as const;


const examFormSchema = z.object({
  topics: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: 'Debes seleccionar al menos un tema.',
  }),
  numQuestions: z.coerce.number().min(1, 'Debe ser al menos 1').max(20, 'No más de 20 por tema.'),
});

type ExamFormValues = z.infer<typeof examFormSchema>;

export function CreateExamForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ExamFormValues>({
    resolver: zodResolver(examFormSchema),
    defaultValues: {
      topics: ['Psicología General'],
      numQuestions: 5,
    },
  });

  async function onSubmit(data: ExamFormValues) {
    setIsLoading(true);
    toast({
      title: 'Generando tu examen...',
      description: 'La IA está preparando tus preguntas. Esto puede tardar un momento.',
    });
    
    try {
        const examInput = {
            topics: data.topics.map(topicName => ({
                name: topicName,
                questionTypes: ['multiple_choice', 'true_false', 'short_answer'],
                numQuestions: data.numQuestions,
            })),
            examType: 'UANL' as const,
        };

        const examData = await generatePersonalizedExam(examInput);

        localStorage.setItem('currentExam', JSON.stringify(examData));
        
        toast({
            title: '¡Examen listo!',
            description: 'Tu examen personalizado ha sido generado. ¡Mucha suerte!',
        });
        
        router.push('/dashboard/exams/session');

    } catch (error) {
        console.error('Error generating exam:', error);
        toast({
            variant: 'destructive',
            title: 'Error al generar el examen',
            description: 'Hubo un problema con la IA. Por favor, intenta de nuevo.',
        });
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="topics"
          render={() => (
            <FormItem>
              <div className="mb-4">
                <FormLabel className="text-base">Temas</FormLabel>
                <FormDescription>
                  Elige los temas que quieres incluir en tu examen de práctica.
                </FormDescription>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {topics.map((item) => (
                  <FormField
                    key={item.id}
                    control={form.control}
                    name="topics"
                    render={({ field }) => {
                      return (
                        <FormItem
                          key={item.id}
                          className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4"
                        >
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(item.id)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...(field.value || []), item.id])
                                  : field.onChange(
                                      field.value?.filter(
                                        (value) => value !== item.id
                                      )
                                    );
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal w-full cursor-pointer">
                            {item.label}
                          </FormLabel>
                        </FormItem>
                      );
                    }}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="numQuestions"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Preguntas por tema</FormLabel>
              <FormControl>
                <Input type="number" {...field} />
              </FormControl>
              <FormDescription>
                Número de preguntas que se generarán para cada tema seleccionado.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
          {isLoading ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generando...</>
          ) : (
            'Crear Examen'
          )}
        </Button>
      </form>
    </Form>
  );
}
