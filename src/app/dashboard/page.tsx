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
import {
  ResponsiveContainer,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from 'recharts';

const performanceData = [
  { name: 'Español', score: 85 },
  { name: 'Mates', score: 62 },
  { name: 'Psico.', score: 91 },
  { name: 'Biología', score: 75 },
  { name: 'Sociales', score: 88 },
];

const progressData = [
  { week: 'Sem 1', score: 65 },
  { week: 'Sem 2', score: 68 },
  { week: 'Sem 3', score: 75 },
  { week: 'Sem 4', score: 72 },
  { week: 'Sem 5', score: 80 },
  { week: 'Sem 6', score: 85 },
];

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
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Progreso General</CardTitle>
          <CardDescription>Evolución de tu puntaje promedio por semana.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="score"
                name="Puntaje"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--primary))' }}
                activeDot={{ r: 8, fill: 'hsl(var(--primary))' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Rendimiento por Tema</CardTitle>
          <CardDescription>Tus puntajes más recientes.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={60} />
              <Tooltip
                cursor={{ fill: 'hsl(var(--accent) / 0.2)' }}
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
                }}
              />
              <Bar dataKey="score" name="Puntaje" fill="hsl(var(--accent))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
