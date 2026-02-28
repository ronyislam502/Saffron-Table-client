"use client";

import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface STextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  name: string;
  label?: string;
}

export function STextarea({
  name,
  label,
  className,
  ...props
}: STextareaProps) {
  const { control } = useFormContext();

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="space-y-2">
          {label && (
            <FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              {label}
            </FormLabel>
          )}
          <FormControl>
            <Textarea
              {...field}
              {...props}
              className={cn(
                "rounded-xl min-h-[120px] bg-muted/30 border-none focus-visible:ring-primary/20 resize-none",
                className
              )}
            />
          </FormControl>
          <FormMessage className="text-[10px]" />
        </FormItem>
      )}
    />
  );
}
