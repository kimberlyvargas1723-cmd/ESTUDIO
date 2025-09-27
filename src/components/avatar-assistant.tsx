'use client';

import { Bot, Calendar, FileText, Search, Sparkles } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

export function AvatarAssistant() {
  const [message] = useState(
    '¡Hola! Soy tu asistente personal. Estoy aquí para ayudarte a conquistar tu examen. ¿Qué necesitas?'
  );

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            size="icon"
            className="h-16 w-16 rounded-full bg-accent text-accent-foreground shadow-lg hover:bg-accent/90"
          >
            <Bot className="h-8 w-8" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 mb-2" side="top" align="end">
          <div className="grid gap-4">
            <div className="space-y-2">
              <h4 className="font-medium leading-none">Asistente IA</h4>
              <p className="text-sm text-muted-foreground">{message}</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href="/dashboard/exams">
                  <FileText className="mr-2 h-4 w-4" />
                  Crear Examen
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/dashboard">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Ver Progreso
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="#">
                  <Search className="mr-2 h-4 w-4" />
                  Buscar Recurso
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/dashboard/plan">
                  <Calendar className="mr-2 h-4 w-4" />
                  Reprogramar
                </Link>
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
