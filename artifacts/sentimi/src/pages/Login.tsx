import React from 'react';
import { useLocation } from 'wouter';
import { Brain, ArrowRight } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function Login() {
  const [, setLocation] = useLocation();
  const { login } = useAuth();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    setLocation('/dashboard');
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-slate-900 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[100px]" />
      </div>

      <div className="w-full max-w-md p-8 relative z-10">
        <div className="flex flex-col items-center mb-10 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-xl shadow-primary/20 mb-6">
            <Brain className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">სენტიმი AI</h1>
          <p className="text-slate-400 font-medium">ავტორიზაცია საგამოცდო MVP ვერსიაში</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-xl p-8 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-300">ელ. ფოსტა</Label>
              <Input 
                id="email" 
                type="email" 
                defaultValue="demo@sentimi.ge" 
                required 
                className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 h-11"
                data-testid="input-email"
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-slate-300">პაროლი</Label>
              </div>
              <Input 
                id="password" 
                type="password" 
                defaultValue="password123" 
                required 
                className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 h-11"
                data-testid="input-password"
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full h-11 text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
              data-testid="button-submit-login"
            >
              სისტემაში შესვლა
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500">
              ეს არის სატესტო გარემო. ნებისმიერი მონაცემით შეგიძლიათ შესვლა.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
