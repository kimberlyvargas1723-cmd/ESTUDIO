import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  BarChart,
  BookCheck,
  ClipboardList,
  Target,
} from 'lucide-react';
import { Charts } from '@/components/charts';


export default function DashboardPage() {
  return (
    <div className="grid gap-4 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
      <Card className="col-span-1 md:col-span-2 lg:col-span-3">
        <CardHeader>
          <CardTitle>¡Hola de nuevo, futura psicóloga!</CardTitle>
          <CardDescription>
            Listos para conquistar el examen. Aquí tienes un resumen de tu progreso.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex flex-col items-center gap-2 rounded-lg bg-primary/10 p-4">
                <Target className="h-8 w-8 text-primary" />
                <p className="font-semibold">Puntaje Meta</p>
                <p className="text-2xl font-bold">92%</p>
            </div>
             <div className="flex flex-col items-center gap-2 rounded-lg bg-primary/10 p-4">
                <ClipboardList className="h-8 w-8 text-primary" />
                <p className="font-semibold">Temas Cubiertos</p>
                <p className="text-2xl font-bold">12/45</p>
            </div>
             <div className="flex flex-col items-center gap-2 rounded-lg bg-primary/10 p-4">
                <BarChart className="h-8 w-8 text-primary" />
                <p className="font-semibold">Puntaje Prom.</p>
                <p className="text-2xl font-bold">81%</p>
            </div>
             <div className="flex flex-col items-center gap-2 rounded-lg bg-primary/10 p-4">
                <BookCheck className="h-8 w-8 text-primary" />
                <p className="font-semibold">Exámenes</p>
                <p className="text-2xl font-bold">4</p>
            </div>
        </CardContent>
      </Card>
      <Charts />
    </div>
  );
}
