import React from 'react';
import { Link, useLocation } from 'wouter';
import { Brain, LayoutDashboard, Sparkles, ListChecks, Gem, LogOut } from 'lucide-react';
import { useAuth } from '@/lib/auth';

export function Sidebar() {
  const [location, setLocation] = useLocation();
  const { logout, activePlan } = useAuth();

  const links = [
    { href: '/dashboard', label: 'მთავარი პანელი', icon: LayoutDashboard },
    { href: '/analyzer', label: 'AI რევიუების ანალიზი', icon: Sparkles },
    { href: '/logs', label: 'ისტორია & ლოგები', icon: ListChecks },
    { href: '/pricing', label: 'ტარიფები & შეძენა', icon: Gem },
  ];

  return (
    <div className="flex h-screen w-64 flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      {/* Logo Area */}
      <div className="flex items-center gap-3 px-6 py-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-sm">
          <Brain className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">სენტიმი</h1>
          <p className="text-xs font-medium text-sidebar-foreground/70 uppercase tracking-wider">B2B SaaS</p>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 space-y-1 px-4 py-4">
        {links.map((link) => {
          const isActive = location === link.href;
          const Icon = link.icon;
          
          return (
            <Link 
              key={link.href} 
              href={link.href} 
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive 
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground' 
                  : 'text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-white'
              }`}
              data-testid={`nav-${link.href.replace('/', '')}`}
            >
              <Icon className={`h-5 w-5 ${isActive ? 'text-primary' : 'text-sidebar-foreground/60'}`} />
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* User Area */}
      <div className="p-4 mt-auto">
        <div className="rounded-xl bg-sidebar-accent/50 p-4 border border-sidebar-border/50">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary font-bold shadow-inner">
              G
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-white truncate">გიორგი</p>
              <p className="text-xs text-sidebar-foreground/70 truncate">giorgi@sentimi.ge</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-2 pt-3 border-t border-sidebar-border/50">
            <div className="flex items-center gap-1.5">
              <Gem className="h-3.5 w-3.5 text-amber-400" />
              <span className="text-xs font-medium text-amber-400">{activePlan}</span>
            </div>
            <button 
              onClick={() => {
                logout();
                setLocation('/');
              }}
              className="text-sidebar-foreground/60 hover:text-white transition-colors"
              title="გასვლა"
              data-testid="button-logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
