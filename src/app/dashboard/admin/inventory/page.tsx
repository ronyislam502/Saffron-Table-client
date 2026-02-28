"use client";

import { useGetAllFoodsQuery, useDeleteFoodMutation } from "@/redux/api/foodApi";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  UtensilsCrossed, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Plus,
  Package,
  Loader2
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ManageDishModal } from "@/components/dashboard/ManageDishModal";
import { DeleteConfirmModal } from "@/components/dashboard/DeleteConfirmModal";
import { toast } from "sonner";

export default function InventoryPage() {
  const { data: foodsResponse, isLoading } = useGetAllFoodsQuery({});
  const [deleteFood, { isLoading: isDeleting }] = useDeleteFoodMutation();
  const [selectedFood, setSelectedFood] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [foodToDelete, setFoodToDelete] = useState<any>(null);
  
  const foods = foodsResponse?.data || [];

  const handleCreate = () => {
    setSelectedFood(null);
    setIsModalOpen(true);
  };

  const handleEdit = (food: any) => {
    setSelectedFood(food);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (food: any) => {
    setFoodToDelete(food);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!foodToDelete) return;
    
    try {
      const res = await deleteFood(foodToDelete?._id).unwrap();
      if (res.success) {
        toast.success("Dish removed successfully.");
        setIsDeleteModalOpen(false);
        setFoodToDelete(null);
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to delete dish.");
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Menu Inventory</h1>
          <p className="text-muted-foreground mt-1 font-medium italic">
            Manage your dishes, prices, and culinary availability.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button 
            onClick={handleCreate}
            className="rounded-xl font-bold shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 transition-all px-8 h-12"
          >
            <Plus className="h-5 w-5 mr-2" />
            Launch New Dish
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden">
        <CardHeader className="border-b border-border/50 bg-muted/20 px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl">Dish List</CardTitle>
              <CardDescription>A comprehensive list of all items currently on your menu.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/10">
              <TableRow className="hover:bg-transparent border-border/50">
                <TableHead className="w-[80px] pl-8 py-4 font-bold uppercase text-[10px] tracking-widest">Image</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Name</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Category</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Price</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Prep Time</TableHead>
                <TableHead className="w-[100px] pr-8 text-right font-bold uppercase text-[10px] tracking-widest">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AnimatePresence mode="popLayout">
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-64 text-center border-none">
                      <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground animate-pulse">
                         <div className="h-10 w-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                         <span className="font-bold uppercase text-[10px] tracking-[0.2em]">Curating Inventory...</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : foods.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-64 text-center border-none">
                      <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                         <UtensilsCrossed className="h-12 w-12 opacity-20" />
                         <span className="font-medium italic">Your kitchen is empty. Add your first dish!</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  foods.map((food: any, index: number) => (
                    <motion.tr 
                      key={food?._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.03 }}
                      className="group/row hover:bg-muted/20 transition-colors border-border/50"
                    >
                      <TableCell className="pl-8">
                        <div className="h-12 w-12 rounded-xl bg-muted overflow-hidden border border-border/50 relative">
                          {food?.image ? (
                            <img src={food?.image} alt={food?.name} className="w-full h-full object-cover group-hover/row:scale-110 transition-transform duration-700" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <UtensilsCrossed className="h-5 w-5 text-muted-foreground/30" />
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-bold text-sm">
                        {food?.name}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="rounded-full px-3 font-bold text-[9px] uppercase tracking-widest border-primary/20 bg-primary/5 text-primary">
                          {food.category?.name || "Uncategorized"}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-bold text-sm text-primary">
                        ${food?.price?.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground font-medium italic">
                        {food?.preparationTime || 0} mins
                      </TableCell>
                      <TableCell className="pr-8 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => handleEdit(food)}
                            className="h-9 w-9 rounded-xl hover:bg-primary/10 hover:text-primary transition-all active:scale-95"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            disabled={isDeleting}
                            onClick={() => handleDeleteClick(food)}
                            className="h-9 w-9 rounded-xl hover:bg-destructive/10 hover:text-destructive transition-all text-destructive active:scale-95"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </motion.tr>
                  )
                ))}
              </AnimatePresence>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <ManageDishModal 
        food={selectedFood}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <DeleteConfirmModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        isLoading={isDeleting}
        itemName={foodToDelete?.name || ""}
      />
    </div>
  );
}
