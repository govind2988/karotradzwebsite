import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { insertWaitlistSignupSchema, type InsertWaitlistSignup } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface WaitlistFormProps {
  className?: string;
  variant?: "default" | "hero" | "cta";
  placeholder?: string;
}

export function WaitlistForm({ className = "", variant = "default", placeholder = "Enter your email" }: WaitlistFormProps) {
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertWaitlistSignup>({
    resolver: zodResolver(insertWaitlistSignupSchema),
    defaultValues: {
      email: "",
    },
  });

  const waitlistMutation = useMutation({
    mutationFn: async (data: InsertWaitlistSignup) => {
      const response = await apiRequest("POST", "/api/waitlist", data);
      return response.json();
    },
    onSuccess: (data) => {
      setIsSuccess(true);
      form.reset();
      toast({
        title: "Welcome to KaroTradz!",
        description: "You've successfully joined our waitlist. We'll notify you when we launch.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/waitlist/stats"] });
    },
    onError: (error: any) => {
      const message = error.message || "Failed to join waitlist. Please try again.";
      toast({
        title: "Signup Failed",
        description: message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertWaitlistSignup) => {
    waitlistMutation.mutate(data);
  };

  if (isSuccess) {
    return (
      <div className={`text-center ${className}`}>
        <div className="text-secondary font-medium mb-2" data-testid="success-message">
          ✅ You're on the list!
        </div>
        <p className="text-sm text-muted-foreground">
          We'll notify you when KaroTradz launches.
        </p>
      </div>
    );
  }

  const buttonText = variant === "cta" ? "Join Waitlist" : "Join the Waitlist";
  const inputClasses = variant === "cta" 
    ? "flex-1 px-6 py-4 rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary border-0"
    : "flex-1 px-4 py-3 border border-input rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
  
  const buttonClasses = variant === "cta"
    ? "bg-secondary text-secondary-foreground px-8 py-4 rounded-lg font-medium hover:bg-secondary/90 transition-colors whitespace-nowrap"
    : "bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium hover:bg-primary/90 transition-colors whitespace-nowrap";

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className={className}>
      <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
        <Input
          {...form.register("email")}
          type="email"
          placeholder={placeholder}
          className={inputClasses}
          disabled={waitlistMutation.isPending}
          data-testid="input-email"
        />
        <Button
          type="submit"
          disabled={waitlistMutation.isPending}
          className={buttonClasses}
          data-testid="button-submit-waitlist"
        >
          {waitlistMutation.isPending ? "Joining..." : buttonText}
        </Button>
      </div>
      {form.formState.errors.email && (
        <p className="text-destructive text-sm mt-2 text-center" data-testid="error-email">
          {form.formState.errors.email.message}
        </p>
      )}
    </form>
  );
}
