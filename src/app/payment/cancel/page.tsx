import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/common/card";
import Button from "@/components/common/user/button";
import { routes } from "@/lib/utils/routes";
import { XCircle, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const PaymentCancel = () => {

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
              <XCircle className="h-16 w-16 text-red-500" />
            </div>
            <CardTitle className="text-2xl text-gray-800">Payment Cancelled</CardTitle>
            <CardDescription className="text-lg">
              Your payment was cancelled. No charges have been made to your account.
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
              <p className="text-sm text-gray-600 mb-2">
                Something went wrong!<br/>
                Don&apos;t worry! Your payment was safely cancelled and no money was charged.
              </p>
            </div>
            
            <div className="space-y-3 pt-4">
              <Link href={routes.ui.garageDashboard}>
                <Button
                  className="w-full flex items-center justify-center border-Primary text-white"
                >
                  <ArrowLeft className="mr-2 h-4 w-4 text-white" />
                  Return Back
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
        
        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Having trouble? Contact our support team at{" "}
            <a href="mailto:support@mitaller.com" className="text-Primary hover:underline">
              support@mitaller.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentCancel;
