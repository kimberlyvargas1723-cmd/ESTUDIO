import { CreateExamForm } from './create-exam-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { FileText } from 'lucide-react';

export default function ExamsPage() {
  return (
    <div className="flex justify-center items-start pt-8">
      <Card className="w-full max-w-3xl">
        <CardHeader className="text-center">
            <div className="mx-auto bg-primary/20 text-primary p-3 rounded-full w-fit mb-4">
                <FileText className="h-8 w-8" />
            </div>
          <CardTitle className="text-2xl">Generador de Exámenes de Práctica</CardTitle>
          <CardDescription>
            Crea un examen personalizado seleccionando los temas que deseas reforzar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CreateExamForm />
        </CardContent>
      </Card>
    </div>
  );
}
