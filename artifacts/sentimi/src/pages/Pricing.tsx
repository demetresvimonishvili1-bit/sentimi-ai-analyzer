import React from 'react';
import { Check, Gem } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';

export default function Pricing() {
  const { activePlan, setActivePlan } = useAuth();
  const { toast } = useToast();

  const handlePurchase = (planName: string) => {
    setActivePlan(planName);
    toast({
      title: "ტარიფი შეცვლილია",
      description: `თქვენ წარმატებით გააქტიურეთ ${planName} პაკეტი`,
    });
  };

  const plans = [
    {
      name: "Standard",
      price: "$29",
      description: "მცირე ბიზნესისთვის და სტარტაპებისთვის",
      features: [
        "1,000 რევიუს ანალიზი თვეში",
        "ძირითადი სენტიმენტის ანალიზი",
        "პასუხების 3 ტონალობა",
        "ელ. ფოსტის მხარდაჭერა",
        "1 მომხმარებელი"
      ],
      popular: false
    },
    {
      name: "Business",
      price: "$79",
      description: "მზარდი კომპანიებისთვის და გუნდებისთვის",
      features: [
        "10,000 რევიუს ანალიზი თვეში",
        "გაფართოებული სენტიმენტის ანალიზი",
        "პასუხების შეუზღუდავი ტონალობა",
        "ავტომატიზაციის ინტეგრაციები (API)",
        "პრიორიტეტული მხარდაჭერა",
        "5 მომხმარებელი"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "$149",
      description: "მსხვილი ორგანიზაციებისთვის",
      features: [
        "შეუზღუდავი რევიუები",
        "Custom AI მოდელის კონფიგურაცია",
        "White-label რეპორტები",
        "24/7 პერსონალური მენეჯერი",
        "SSO ავტორიზაცია",
        "შეუზღუდავი მომხმარებლები"
      ],
      popular: false
    }
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="text-center max-w-2xl mx-auto mt-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-4">გამჭვირვალე ტარიფები</h1>
        <p className="text-lg text-slate-500">
          აირჩიეთ პაკეტი, რომელიც საუკეთესოდ ერგება თქვენი ბიზნესის მოთხოვნებს. გადაიხადეთ მხოლოდ იმისთვის, რასაც იყენებთ.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
        {plans.map((plan, index) => {
          const isActive = activePlan === plan.name;
          
          return (
            <Card 
              key={plan.name} 
              className={`relative shadow-lg transition-all duration-300 ${
                plan.popular 
                  ? 'border-primary ring-2 ring-primary/20 md:scale-105 z-10' 
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide flex items-center gap-1 shadow-sm">
                  <Gem className="h-3 w-3" />
                  ყველაზე პოპულარული
                </div>
              )}
              
              <CardHeader className="text-center pb-8 pt-8">
                <CardTitle className="text-2xl font-bold text-slate-900">{plan.name}</CardTitle>
                <CardDescription className="h-10 mt-2">{plan.description}</CardDescription>
                <div className="mt-6 flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-extrabold tracking-tight text-slate-900">{plan.price}</span>
                  <span className="text-slate-500 font-medium">/თვეში</span>
                </div>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-4 text-sm text-slate-600">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              
              <CardFooter className="pt-8 pb-8">
                <Button 
                  className={`w-full h-12 text-base font-semibold ${
                    isActive 
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white' 
                      : plan.popular 
                        ? 'bg-primary hover:bg-primary/90' 
                        : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                  onClick={() => handlePurchase(plan.name)}
                  disabled={isActive}
                  data-testid={`button-plan-${plan.name.toLowerCase()}`}
                >
                  {isActive ? 'აქტიური პაკეტი' : 'პაკეტის შეძენა'}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
