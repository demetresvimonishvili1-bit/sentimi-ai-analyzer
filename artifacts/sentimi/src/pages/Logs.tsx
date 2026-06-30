import React from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Loader2, Trash2, Database } from 'lucide-react';
import { format } from 'date-fns';
import { 
  useListReviews, 
  useDeleteReview,
  getListReviewsQueryKey
} from '@workspace/api-client-react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

export default function Logs() {
  const { data: reviews, isLoading } = useListReviews();
  const deleteMutation = useDeleteReview();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleDelete = (id: number) => {
    deleteMutation.mutate(
      { id },
      {
        onSuccess: () => {
          toast({
            title: "წაშლილია",
            description: "ჩანაწერი წარმატებით წაიშალა",
          });
          queryClient.invalidateQueries({ queryKey: getListReviewsQueryKey() });
        }
      }
    );
  };

  const getSentimentBadge = (sentiment: string, label: string) => {
    const baseClasses = "px-2.5 py-1 rounded-full text-xs font-medium border inline-flex items-center gap-1.5 whitespace-nowrap";
    if (sentiment === 'positive') return <span className={`${baseClasses} bg-emerald-50 text-emerald-700 border-emerald-200`}>{label}</span>;
    if (sentiment === 'negative') return <span className={`${baseClasses} bg-rose-50 text-rose-700 border-rose-200`}>{label}</span>;
    return <span className={`${baseClasses} bg-amber-50 text-amber-700 border-amber-200`}>{label}</span>;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full w-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">ისტორია & ლოგები</h1>
        <p className="text-slate-500 mt-1">დამუშავებული რევიუების და გენერირებული პასუხების არქივი</p>
      </div>

      <Card className="shadow-sm border-slate-200 overflow-hidden">
        {reviews && reviews.length > 0 ? (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50/80">
                <TableRow>
                  <TableHead className="w-[120px] font-semibold">თარიღი</TableHead>
                  <TableHead className="w-[30%] font-semibold">მომხმარებლის რევიუ</TableHead>
                  <TableHead className="w-[140px] font-semibold text-center">სენტიმენტი</TableHead>
                  <TableHead className="w-[40%] font-semibold">AI პასუხი</TableHead>
                  <TableHead className="w-[80px] text-right font-semibold"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reviews.map((review) => (
                  <TableRow key={review.id} className="group">
                    <TableCell className="text-slate-500 text-sm align-top whitespace-nowrap">
                      {format(new Date(review.createdAt), 'dd.MM.yyyy')}
                    </TableCell>
                    <TableCell className="align-top">
                      <div className="line-clamp-3 text-sm text-slate-700" title={review.text}>
                        {review.text}
                      </div>
                    </TableCell>
                    <TableCell className="align-top text-center">
                      {getSentimentBadge(review.sentiment, review.sentimentLabel)}
                    </TableCell>
                    <TableCell className="align-top">
                      <div className="line-clamp-3 text-sm text-slate-600 italic bg-slate-50 p-2 rounded border border-slate-100" title={review.reply}>
                        "{review.reply}"
                      </div>
                    </TableCell>
                    <TableCell className="align-top text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                        onClick={() => handleDelete(review.id)}
                        disabled={deleteMutation.isPending}
                        data-testid={`button-delete-${review.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center px-4">
            <div className="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <Database className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-1">ისტორია ცარიელია</h3>
            <p className="text-slate-500 max-w-sm">
              თქვენ ჯერ არ გაქვთ შენახული რევიუები. გამოიყენეთ "AI რევიუების ანალიზი" გვერდი ახალი მონაცემების დასამატებლად.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
