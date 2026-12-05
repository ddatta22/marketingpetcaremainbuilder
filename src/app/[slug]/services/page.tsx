import { notFound } from "next/navigation";
import TenantShell from "@/components/templates/TenantShell";
import { buildTenantMetadata, getTenantPageContext } from "@/lib/tenant-metadata";
import ServicesPageView from "@/components/landingpageone/ServicesPageView";



export async function generateStaticParams() {
    return [];
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    return buildTenantMetadata(slug, {
        pageTitle: "Services",
        canonicalPath: "/services",
    });
}

export default async function ServicesPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const ctx = await getTenantPageContext(slug);
    if (!ctx) return notFound();

    return (
        <TenantShell data={ctx.templateData} settings={ctx.settings} isSubPage={false}>
            <ServicesPageView data={ctx.templateData} settings={ctx.settings} />
        </TenantShell>
    );
}