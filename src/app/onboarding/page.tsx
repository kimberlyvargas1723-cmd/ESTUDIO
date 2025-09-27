'use client';

import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import { GraduationCap } from 'lucide-react';

const resources = [
  { id: 'videos', label: 'Videos' },
  { id: 'pdfs', label: 'PDFs' },
  { id: 'ejercicios', label: 'Ejercicios Prácticos' },
] as const;

const onboardingFormSchema = z.object({
  learningStyle: z.enum(['visual', 'auditivo', 'kinestesico'], {
    required_error: 'Debes seleccionar un estilo de aprendizaje.',
  }),
  studyPace: z.enum(['rapido', 'moderado', 'pausado'], {
    required_error: 'Debes seleccionar un ritmo de estudio.',
  }),
  resources: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: 'Debes seleccionar al menos un tipo de recurso.',
  }),
  availableHours: z.coerce
    .number()
    .min(1, 'Debes tener al menos 1 hora disponible.'),
  confidence: z.enum(['alto', 'medio', 'bajo'], {
    required_error: 'Debes seleccionar tu nivel de confianza.',
  }),
});

type OnboardingFormValues = z.infer<typeof onboardingFormSchema>;

const defaultValues: Partial<OnboardingFormValues> = {
  resources: ['videos', 'ejercicios'],
};

export default function OnboardingPage() {
  const router = useRouter();
  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingFormSchema),
    defaultValues,
  });

  function onSubmit(data: OnboardingFormValues) {
    localStorage.setItem('onboardingData', JSON.stringify(data));
    toast({
      title: '¡Bienvenida!',
      description: 'Hemos guardado tus preferencias. ¡Comencemos a estudiar!',
    });
    router.push('/dashboard');
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4 sm:p-6 lg:p-8">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/20 text-primary p-3 rounded-full w-fit mb-4">
            <GraduationCap className="h-8 w-8" />
          </div>
          <CardTitle className="text-2xl">¡Bienvenida a UANL Prep Ace!</CardTitle>
          <CardDescription>
            Para personalizar tu experiencia, por favor contesta estas breves preguntas.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="learningStyle"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>¿Cuál es tu estilo de aprendizaje principal?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="visual" />
                          </FormControl>
                          <FormLabel className="font-normal">Visual</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="auditivo" />
                          </FormControl>
                          <FormLabel className="font-normal">Auditivo</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="kinestesico" />
                          </FormControl>
                          <FormLabel className="font-normal">Kinestésico / Práctico</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="resources"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">¿Qué tipo de recursos prefieres?</FormLabel>
                    </div>
                    {resources.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="resources"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item.id}
                              className="flex flex-row items-start space-x-3 space-y-0"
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
                              <FormLabel className="font-normal">
                                {item.label}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="availableHours"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>¿Cuántas horas a la semana puedes dedicar al estudio?</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Ej: 10" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confidence"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>¿Cuál es tu nivel de confianza general para el examen?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-2"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="alto" /></FormControl>
                          <FormLabel className="font-normal">Alto</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="medio" /></FormControl>
                          <FormLabel className="font-normal">Medio</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="bajo" /></FormControl>
                          <FormLabel className="font-normal">Bajo</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" size="lg">Comenzar Mi Preparación</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
