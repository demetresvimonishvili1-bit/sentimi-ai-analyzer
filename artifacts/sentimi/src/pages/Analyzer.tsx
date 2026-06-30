import React, { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Sparkles, Loader2, Save, Check } from 'lucide-react';
import { 
  useAnalyzeReview, 
  useSaveReview,
  getListReviewsQueryKey,
  AnalyzeInputTone,
  AnalysisResult
} from '@workspace/api-client-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export default function Analyzer() {
  const [text, setText] = useState('');
  const [tone, setTone] = useState<AnalyzeInputTone>('diplomatic');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const analyzeMutation = useAnalyzeReview();
  const saveMutation = useSaveReview();

  const handleAnalyze = () => {
    if (!text.trim()) {
      toast({
        title: "შეცდომა",
        description: "გთხოვთ შეიყვანოთ რევიუს ტექსტი",
        variant: "destructive"
      });
      return;
    }
    
    analyzeMutation.mutate(
      { data: { text, tone } },
      {
        onSuccess: (data) => {
          setResult(data);
        },
        onError: () => {
          toast({
            title: "შეცდომა",
            description: "ანალიზის პროცესში დაფიქსირდა შეცდომა",
            variant: "destructive"
          });
        }
      }
    );
  };

  const handleSave = () => {
    if (!result) return;
    
    saveMutation.mutate(
      { 
        data: { 
          text,
          sentiment: result.sentiment,
          sentimentLabel: result.sentimentLabel,
          reply: result.reply,
          tone,
          confidence: result.confidence
        } 
      },
      {
        onSuccess: () => {
          toast({
            title: "შენახულია",
            description: "რევიუ წარმატებით შეინახა ისტორიაში",
          });
          queryClient.invalidateQueries({ queryKey: getListReviewsQueryKey() });
          
          // Optional: clear form
          // setText('');
          // setResult(null);
        }
      }
    );
  };

  const getSentimentColor = (sentiment: string) => {
    if (sentiment === 'positive') return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (sentiment === 'negative') return 'bg-rose-100 text-rose-800 border-rose-200';
    return 'bg-amber-100 text-amber-800 border-amber-200';
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">AI რევიუების ანალიზი</h1>
        <p className="text-slate-500 mt-1">შეიყვანეთ მომხმარებლის კომენტარი და მიიღეთ გონივრული პასუხი</p>
      </div>

      <Card className="shadow-sm border-slate-200">
        <CardContent className="p-6 space-y-6">
          <div className="space-y-3">
            <Label htmlFor="reviewText" className="text-sm font-semibold text-slate-700">მომხმარებლის რევიუ</Label>
            <Textarea
              id="reviewText"
              placeholder="მაგ: გუშინ ვიყავი თქვენს ფილიალში და ძალიან უკმაყოფილო დავრჩი მომსახურებით..."
              className="min-h-[150px] resize-none text-base p-4"
              value={text}
              onChange={(e) => setText(e.target.value)}
              data-testid="input-review-text"
            />
          </div>

          <div className="space-y-3">
            <Label htmlFor="toneSelect" className="text-sm font-semibold text-slate-700">პასუხის ტონი</Label>
            <Select value={tone} onValueChange={(val: AnalyzeInputTone) => setTone(val)}>
              <SelectTrigger id="toneSelect" className="w-full md:w-[300px] h-11" data-testid="select-tone">
                <SelectValue placeholder="აირჩიეთ ტონი" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="diplomatic">პროფესიონალური & დიპლომატიური</SelectItem>
                <SelectItem value="empathetic">ემპათიური & ბოდიშის მომხდელი</SelectItem>
                <SelectItem value="friendly">მეგობრული & თბილი</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter className="bg-slate-50 border-t border-slate-100 p-6">
          <Button 
            onClick={handleAnalyze} 
            disabled={analyzeMutation.isPending || !text.trim()}
            className="w-full md:w-auto h-11 px-8 shadow-sm"
            data-testid="button-analyze"
          >
            {analyzeMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                მიმდინარეობს ანალიზი...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                გენერაცია
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {result && (
        <Card className="shadow-sm border-slate-200 border-l-4 border-l-primary animate-in fade-in slide-in-from-bottom-4">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>ანალიზის შედეგი</CardTitle>
                <CardDescription>AI-ს მიერ შეფასებული განწყობა და გენერირებული პასუხი</CardDescription>
              </div>
              <div className={`px-4 py-1.5 rounded-full border text-sm font-semibold shadow-sm ${getSentimentColor(result.sentiment)}`}>
                {result.sentimentLabel}
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label className="text-slate-500 text-xs uppercase tracking-wider font-semibold">შემოთავაზებული პასუხი</Label>
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 text-slate-800 text-base leading-relaxed">
                {result.reply}
              </div>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <div className="text-slate-500 flex items-center gap-2">
                დარწმუნების კოეფიციენტი: <span className="font-semibold text-slate-700">{Math.round(result.confidence * 100)}%</span>
              </div>
              
              <Button 
                variant="outline" 
                onClick={handleSave}
                disabled={saveMutation.isPending}
                className="gap-2"
                data-testid="button-save-review"
              >
                {saveMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : saveMutation.isSuccess ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                ისტორიაში შენახვა
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
