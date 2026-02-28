"use client";

import { useFormContext, Controller } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface SInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label?: string;
}

export function SInput({
  name,
  label,
  className,
  ...props
}: SInputProps) {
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
            <Input
              {...field}
              {...props}
              className={cn(
                "rounded-xl h-11 bg-muted/30 border-none focus-visible:ring-primary/20",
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
