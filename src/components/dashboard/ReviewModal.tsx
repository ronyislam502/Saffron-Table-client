"use client";

import { useState } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "../ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Star, Loader2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCreateReviewMutation } from "@/redux/api/reviewApi";
import { useCreateServiceReviewMutation } from "@/redux/api/serviceReviewApi";
import { useAppSelector } from "@/redux/hooks";
import { useCurrentUser } from "@/redux/features/authSlice";
import { toast } from "sonner";
import { motion } from "framer-motion";

interface ReviewModalProps {
  order: any;
  isOpen: boolean;
  onClose: () => void;
}

interface FoodReviewItem {
  food: string;
  name: string;
  rating: number;
  feedback: string;
}

export function ReviewModal({ order, isOpen, onClose }: ReviewModalProps) {
  const user = useAppSelector(useCurrentUser);
  const [createReview, { isLoading: isFoodReviewLoading }] = useCreateReviewMutation();
  const [createServiceReview, { isLoading: isServiceReviewLoading }] = useCreateServiceReviewMutation();
  
  const [serviceRating, setServiceRating] = useState(5);
  const [serviceFeedback, setServiceFeedback] = useState("");

  const [reviews, setReviews] = useState<FoodReviewItem[]>(
    order?.foods?.map((item: any) => ({
      food: item?.food?._id,
      name: item?.food?.name,
      rating: 5,
      feedback: ""
    })) || []
  );

  const isLoading = isFoodReviewLoading || isServiceReviewLoading;

  const handleRatingChange = (index: number, rating: number) => {
    const newReviews = [...reviews];
    newReviews[index].rating = rating;
    setReviews(newReviews);
  };

  const handleFeedbackChange = (index: number, feedback: string) => {
    const newReviews = [...reviews];
    newReviews[index].feedback = feedback;
    setReviews(newReviews);
  };

  const handleSubmit = async () => {
    try {
      if (!user?._id) {
        toast.error("User not found. Please log in again.");
        return;
      }

      const foodPayload = {
        user: user?._id,
        order: order?._id,
        feedbacks: reviews.map(r => ({
          food: r.food,
          feedback: r.feedback || "Excellent quality!",
          rating: r.rating
        }))
      };

      const servicePayload = {
        user: user?._id,
        order: order?._id,
        rating: serviceRating,
        feedback: serviceFeedback || "Great service, thank you!"
      };

      // Execute both mutations
      const [foodRes, serviceRes] = await Promise.all([
        createReview(foodPayload).unwrap(),
        createServiceReview(servicePayload).unwrap()
      ]);

      if (foodRes.success && serviceRes.success) {
        toast.success("Thank you for your comprehensive feedback!");
        onClose();
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to submit reviews. Please try again.");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-card/60 backdrop-blur-2xl border-none shadow-2xl rounded-[2.5rem] p-0 overflow-hidden">
        <DialogHeader className="p-8 pb-4 bg-muted/20">
          <DialogTitle className="text-2xl font-black italic">Share Your Experience</DialogTitle>
          <DialogDescription className="text-muted-foreground font-medium italic">
            Rate the culinary delights from your order #{order?._id?.slice(-8).toUpperCase()}
          </DialogDescription>
        </DialogHeader>

        <div className="p-8 pt-2 max-h-[60vh] overflow-y-auto space-y-8 custom-scrollbar">
          <div className="space-y-4 p-6 rounded-3xl bg-primary/5 border border-primary/20 group">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h4 className="font-bold text-lg text-primary">Overall Service</h4>
                <p className="text-[10px] text-primary/60 font-bold uppercase tracking-widest italic">How was your experience?</p>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setServiceRating(star)}
                    className="focus:outline-none transition-transform hover:scale-110 active:scale-95"
                  >
                    <Star 
                      className={cn(
                        "h-7 w-7 transition-colors duration-300",
                        star <= serviceRating ? "fill-primary text-primary" : "text-primary/20"
                      )} 
                    />
                  </button>
                ))}
              </div>
            </div>
            <Textarea 
              placeholder="What could we have done better? Or what did you love about our service?"
              className="bg-card/40 border-none focus-visible:ring-primary/20 rounded-2xl min-h-[100px] text-sm italic font-medium"
              value={serviceFeedback}
              onChange={(e) => setServiceFeedback(e.target.value)}
            />
          </div>

          <div className="h-[1px] w-full bg-border/50" />

          <div className="space-y-2">
            <h4 className="text-sm font-black italic uppercase tracking-widest text-muted-foreground/60">Individual Dish Ratings</h4>
          </div>

          {reviews.map((item, idx) => (
            <div key={item.food} className="space-y-4 p-6 rounded-3xl bg-muted/20 border border-border/50 group hover:border-primary/20 transition-all">
              <div className="flex items-center justify-between">
                 <h4 className="font-bold text-lg">{item.name}</h4>
                 <div className="flex gap-1">
                   {[1, 2, 3, 4, 5].map((star) => (
                     <button
                       key={star}
                       onClick={() => handleRatingChange(idx, star)}
                       className="focus:outline-none transition-transform hover:scale-110 active:scale-95"
                     >
                       <Star 
                         className={cn(
                           "h-6 w-6 transition-colors duration-300",
                           star <= item.rating ? "fill-amber-500 text-amber-500" : "text-muted-foreground/30"
                         )} 
                       />
                     </button>
                   ))}
                 </div>
              </div>
              
              <Textarea 
                placeholder="Share your thoughts on the taste and presentation..."
                className="bg-card/40 border-none focus-visible:ring-primary/20 rounded-2xl min-h-[100px] text-sm italic font-medium"
                value={item.feedback}
                onChange={(e) => handleFeedbackChange(idx, e.target.value)}
              />
            </div>
          ))}
        </div>

        <DialogFooter className="p-8 pt-4 bg-muted/20 flex items-center justify-between">
           <Button 
            variant="ghost" 
            onClick={onClose}
            className="rounded-xl font-bold italic"
           >
             Maybe Later
           </Button>
           <Button 
            onClick={handleSubmit}
            disabled={isLoading}
            className="rounded-xl font-bold px-10 h-12 shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 transition-all active:scale-95"
           >
             {isLoading ? (
               <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Submitting...
               </>
             ) : (
               <>
                Submit Review
                <CheckCircle2 className="ml-2 h-4 w-4" />
               </>
             )}
           </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
