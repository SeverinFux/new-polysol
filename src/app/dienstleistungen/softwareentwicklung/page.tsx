import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/content/services";

const service = getService("softwareentwicklung");

export const metadata: Metadata = { title: service.title, description: service.lead };

export default function Page() {
  return <ServicePage service={service} />;
}
