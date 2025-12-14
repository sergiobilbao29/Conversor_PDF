"use client";

import { Button } from "@/components/ui/button";
import { Heart, ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useLanguage } from "@/lib/language-context";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";

export function DonateButton() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState<number>(5);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);

  const predefinedAmounts = [3, 5, 10, 20, 50];

  const handleDonate = async () => {
    const donationAmount = customAmount
      ? Number.parseFloat(customAmount)
      : amount;

    console.log("[v0] Donation amount:", donationAmount);

    if (!donationAmount || donationAmount < 1) {
      alert(t.donate.minAmount || "The minimum amount is $1 USD");
      return;
    }

    setIsProcessing(true);
    setCheckoutUrl(null);

    try {
      console.log("[v0] Sending donation request...");

      const apiUrl = "https://5e9b6b38ec3d.ngrok-free.app";
      console.log("[v0] Sending donation request to:", `${apiUrl}/api/donate`);

      const response = await fetch(`${apiUrl}/api/donate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({
          amount: donationAmount,
        }),
      });

      console.log("[v0] Response status:", response.status);

      const data = await response.json();
      console.log("[v0] Response data:", data);

      if (data.success && data.checkoutUrl) {
        console.log("[v0] Redirecting to Stripe checkout:", data.checkoutUrl);

        if (!data.checkoutUrl.startsWith("https://checkout.stripe.com")) {
          console.error("[v0] Invalid checkout URL:", data.checkoutUrl);
          alert("Invalid checkout URL received. Please try again.");
          setIsProcessing(false);
          return;
        }

        // Try to open in new tab first
        const newWindow = window.open(data.checkoutUrl, "_blank");

        if (
          !newWindow ||
          newWindow.closed ||
          typeof newWindow.closed === "undefined"
        ) {
          // Popup was blocked, show manual link
          console.log("[v0] Popup blocked, showing manual link");
          setCheckoutUrl(data.checkoutUrl);
          setIsProcessing(false);
        } else {
          // Successfully opened in new tab
          console.log("[v0] Opened in new tab successfully");
          setIsProcessing(false);
          setOpen(false);
        }
      } else {
        console.error("[v0] Donation failed:", data.error);
        alert(data.error || "Error processing donation");
        setIsProcessing(false);
      }
    } catch (error) {
      console.error("[v0] Error processing donation:", error);
      alert("Error processing donation. Please try again.");
      setIsProcessing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2">
          <Heart className="w-4 h-4 text-primary fill-primary" />
          <span className="hidden sm:inline">{t.header.donate}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary fill-primary" />
            {t.donate.title}
          </DialogTitle>
          <DialogDescription>{t.donate.description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {checkoutUrl && (
            <Alert>
              <ExternalLink className="h-4 w-4" />
              <AlertDescription className="space-y-2">
                <p className="font-medium">
                  Please click the button below to complete your donation:
                </p>
                <Button asChild className="w-full" size="lg">
                  <a
                    href={checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Continue to Payment{" "}
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </AlertDescription>
            </Alert>
          )}

          {!checkoutUrl && (
            <>
              <div className="space-y-3">
                <Label>{t.donate.amount}</Label>
                <div className="grid grid-cols-3 gap-2">
                  {predefinedAmounts.map((value) => (
                    <Button
                      key={value}
                      variant={
                        amount === value && !customAmount
                          ? "default"
                          : "outline"
                      }
                      onClick={() => {
                        setAmount(value);
                        setCustomAmount("");
                      }}
                      className="w-full"
                    >
                      ${value}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="custom-amount">{t.donate.customAmount}</Label>
                <Input
                  id="custom-amount"
                  type="number"
                  placeholder="Enter an amount"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  min="1"
                />
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm text-muted-foreground">
                  {t.donate.securePayment}
                </p>
              </div>

              <Button
                onClick={handleDonate}
                disabled={isProcessing}
                className="w-full"
                size="lg"
              >
                {isProcessing
                  ? "Processing..."
                  : `${t.donate.donateButton} $${customAmount || amount} USD`}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                {t.donate.thankYou}
              </p>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
