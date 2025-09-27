import Link from 'next/link';
import {
  Sidebar,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { MainNav } from '@/components/main-nav';
import { UserNav } from '@/components/user-nav';
import { AvatarAssistant } from '@/components/avatar-assistant';
import { Settings } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="min-h-screen">
        <Sidebar>
          <SidebarHeader>
            <Button
              variant="ghost"
              className="gap-2 w-full justify-start text-base font-semibold"
              asChild
            >
              <Link href="/dashboard">
                <Icons.logo className="h-6 w-6" />
                <div className="flex flex-col items-start duration-200 group-data-[collapsible=icon]:hidden">
                  <h1>UANL Prep Ace</h1>
                </div>
              </Link>
            </Button>
          </SidebarHeader>
          <SidebarContent>
            <MainNav />
          </SidebarContent>
          <SidebarFooter>
            <Button variant="ghost" className="gap-2 w-full justify-start">
              <Settings />
              <span>Ajustes</span>
            </Button>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <SidebarTrigger className="sm:hidden" />
            <div className="ml-auto flex items-center gap-4">
              <UserNav />
            </div>
          </header>
          <main className="flex-1 p-4 sm:px-6 sm:py-0 space-y-4">
            {children}
          </main>
        </SidebarInset>
      </div>
      <AvatarAssistant />
    </SidebarProvider>
  );
}
