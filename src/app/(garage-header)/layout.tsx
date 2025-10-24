import Footer from "@/components/common/user/footer";
import Header from "@/components/layouts/landing-page-header";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "MI Taller",
  description:
    "MI Taller helps users find and review nearby garages, ensuring they get quality vehicle services with confidence. Search by service type and read customer feedback before you visit.",
  openGraph: {
    title: "MI Taller",
    description:
      "Find trusted garages nearby, compare services, and read real reviews. Your car deserves the best!",
    url: "https://mitaller.co",
    siteName: "MI Taller",
    images: [
      {
        url: "https://mitalle.co/assets/logo.svg",
        width: 1200,
        height: 630,
        alt: "MI Taller Preview Image",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MI Taller",
    description:
      "Find trusted garages nearby, compare services, and read real reviews. Your car deserves the best!",
    images: ["https://mitaller.co/assets/logo.svg"],
  },
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header/>
        {children}
      <Footer/>
    </> 
  );
}
