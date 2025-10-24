import LandingPage from "@/components/landing-page";
import React from "react";
import { routes } from "@/lib/utils/routes";
import { apiRequest } from "@/lib/utils/api-request";

const Home:React.FC =async () => {
  const servicesPromise = apiRequest({
    endpoint: routes.api.auth.services,
    method: "GET",
  });

  const [ services ] = await Promise.all([
    servicesPromise,
  ]);
  return <LandingPage services={services} />;
}

export default Home;
