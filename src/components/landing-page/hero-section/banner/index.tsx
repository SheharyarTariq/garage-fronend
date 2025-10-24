import { headers } from 'next/headers';
import Image from 'next/image'
import React from 'react'

const BannerImage = async () => {
  const host = (await headers()).get("host") || "";
  let imageSrc = "/assets/landing-page/toyota.png";

  if (host.endsWith(".mx")) {
    imageSrc = "/assets/landing-page/nissan.png";
  } else if (host.endsWith(".co")) {
    imageSrc = "/assets/landing-page/toyota.png";
  }
  return  <Image src={imageSrc} alt="front car" width={1166} height={356} className="lg:-my-40 sm:-my-20 -my-8"/>
}

export default BannerImage