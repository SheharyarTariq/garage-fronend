'use client';
import confetti from "canvas-confetti";
import Button from "@/components/common/user/button";
import Image from "next/image";
import Link from "next/link";
import apiCall from "@/lib/utils/api-call";
import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/common/card";
import { CheckCircle } from "lucide-react";
import { routes } from "@/lib/utils/routes";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { UserType } from "@/components/common/types";

export default function SuccessPayment() {
  const { setCurrentUser } = useAppContext();
  
  useEffect(() => {
    confetti({
      particleCount: 300,
      spread: 90,
      origin: { y: 0.6 },
    });
  }, []);


  useEffect(() => {
    const getProfile = async () => {
      try {
        const response = await apiCall({
          path: routes.api.auth.profile,
          method: "GET",
          isProtected: true,
        });

        if (response.status === 200) {
          setCurrentUser(response.data as UserType);
        } else {
          setCurrentUser(null);
          await fetch(routes.api.next.logout, { method: 'POST' });
        }
      } catch {
        setCurrentUser(null);
        await fetch(routes.api.next.logout, { method: 'POST' });
      }
    };

    getProfile();
  }, [setCurrentUser]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="relative h-24 w-80">
            <Image
              src="/assets/icon.svg" 
              alt="MI Taller" 
              fill
            />
          </div>
        </div>

        <Card className="text-center">
          <CardHeader className="pb-4">
            <div className="flex justify-center mb-4">
              <CheckCircle className="h-16 w-16 text-Primary" />
            </div>
            <CardTitle className="text-2xl text-Primary">Payment Successful!</CardTitle>
            <CardDescription className="text-lg">
              Thank you for your purchase. Your payment has been processed successfully.
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="bg-Primary/10 p-4 rounded-lg border border-Primary/20">
              <p className="text-sm text-SlateGray mb-2">
                You are now allowed to register an unlimited number of garages.
              </p>
            </div>
            
            <div className="space-y-3 pt-4">
              <Link href={routes.ui.garageDashboard}>
                <Button 
                  className="w-full bg-Primary text-white hover:bg-Primary/90"
                >
                  Return to Add Garage
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
        
        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Need help? Contact our support team at{" "}
            <a href="mailto:support@mitaller.com" className="text-Primary hover:underline">
              support@mitaller.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
