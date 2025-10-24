"use client"
import Button from "@/components/common/user/button";
import Image from "next/image";
import { Home } from "lucide-react";
import { useEffect } from "react";
import { removeTokens } from "@/lib/utils/auth-cookies";
import { routes } from "@/lib/utils/routes";

export default function Unauthorized() {
  useEffect(() => {
    const handleLogout = async () => {
      await removeTokens();
    };
    handleLogout();
  }, []);

  const handleRedirection = () => {
    if (typeof window !== "undefined") {
      window.location.href = routes.ui.root;
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md w-full">
        <div className="flex justify-center mb-8">
          <div className="relative w-full h-16">
            <Image 
              src="/assets/logo.svg" 
              alt="MI Taller" 
              fill
            />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-6xl font-bold text-Primary mb-4">401</h1>
            <h2 className="text-2xl font-semibold text-SlateGray mb-2">Session Expired</h2>
            <p className="text-SlateGray mb-6">
              Sorry, the page you&apos;re looking for requires Authentication.<br/>Please Login again
            </p>
          </div> 
          <Button 
            onClick={handleRedirection}
            className="flex w-full justify-center text-white items-center bg-Primary hover:bg-Primary/90"
          >
            <Home className="mr-2 h-4 w-4 text-white" />
            Return to Home
          </Button>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-muted-foreground">
            Need help? Contact our support team at{" "}
            <a href="mailto:support@mitaller.com" className="text-Primary underline">
              support@mitaller.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
