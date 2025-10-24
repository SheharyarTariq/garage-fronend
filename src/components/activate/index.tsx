"use client";

import Button from "@/components/common/user/button";
import Link from "next/link";
import confetti from "canvas-confetti";
import { useEffect, useState } from "react";
import { CheckCircle, Home } from "lucide-react";
import { routes } from "@/lib/utils/routes";
import { useRouter } from "next/navigation";

const Activate = () => {
  const [seconds, setSeconds] = useState(15);
  const router = useRouter();

  useEffect(() => {
    confetti({
      particleCount: 300,
      spread: 90,
      origin: { y: 0.6 },
    });
  }, []);

  useEffect(() => {
    if (seconds === 0) {
      router.push(routes.ui.root);
      return;
    }
    const timer = setTimeout(() => setSeconds((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds, router]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md w-full">
        <div className="space-y-6">
          <div>
            <CheckCircle className="mx-auto h-16 w-16 text-Primary mb-4" />
            <h1 className="text-4xl font-bold text-Primary mb-2">
              Account Activated
            </h1>
            <p className="text-SlateGray mb-6">
              Your account has been successfully activated. You can now log in
              and start using MiTaller 🚗
            </p>
            <p className="text-sm text-muted-foreground">
              You will be redirected in{" "}
              <span className="font-semibold text-Primary">{seconds}</span>{" "}
              seconds...
            </p>
          </div>

          <Link href={routes.ui.root}>
            <Button className="flex w-full justify-center text-white items-center bg-Primary hover:bg-Primary/90">
              <Home className="mr-2 h-4 w-4 text-white" />
              Go to Home
            </Button>
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-muted-foreground">
            Need help? Contact our support team at{" "}
            <a
              href="mailto:support@mitaller.com"
              className="text-Primary underline"
            >
              support@mitaller.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Activate;
