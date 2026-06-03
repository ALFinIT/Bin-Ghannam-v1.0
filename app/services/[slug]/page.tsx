import { notFound } from "next/navigation";
import { ServicePageTemplate } from "@/components/service-page-template";
import { getServicePage, servicePages } from "@/lib/site-data";

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getServicePage(slug);
  return {
    title: page ? `${page.title} | Bin Ghannam` : "Services | Bin Ghannam"
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getServicePage(slug);

  if (!page) {
    notFound();
  }

  return <ServicePageTemplate page={page} />;
}
