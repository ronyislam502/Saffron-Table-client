"use client";

import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Trash2, AlertTriangle, Loader2 } from "lucide-react";

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
  itemName: string;
}

export function DeleteConfirmModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  isLoading, 
  itemName 
}: DeleteConfirmModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-card/60 backdrop-blur-2xl border-none shadow-2xl rounded-[2.5rem] p-0 overflow-hidden">
        <div className="p-8 space-y-6">
          <div className="flex justify-center">
            <div className="h-20 w-20 rounded-full bg-destructive/10 flex items-center justify-center animate-pulse">
              <AlertTriangle className="h-10 w-10 text-destructive" />
            </div>
          </div>
          
          <div className="text-center space-y-2">
            <DialogTitle className="text-2xl font-black italic">Irreversible Action</DialogTitle>
            <DialogDescription className="text-muted-foreground font-medium italic">
              Are you absolutely sure you want to remove <span className="text-foreground font-bold not-italic">"{itemName}"</span> from your culinary repertoire? This cannot be undone.
            </DialogDescription>
          </div>
        </div>

        <DialogFooter className="bg-muted/20 p-8 flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={onClose} 
            disabled={isLoading}
            className="rounded-xl font-bold italic"
          >
            Preserve Dish
          </Button>
          <Button 
            variant="destructive" 
            onClick={onConfirm}
            disabled={isLoading}
            className="rounded-xl font-bold px-10 h-12 shadow-xl shadow-destructive/20 transition-all active:scale-95"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Removing...
              </>
            ) : (
              <>
                Confirm Deletion
                <Trash2 className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
