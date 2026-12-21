import { TemplateGallery, type GalleryTemplate } from "@/components/gallery/template-gallery";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import { templates as designedTemplates } from "@/lib/templates";

const designed: GalleryTemplate[] = designedTemplates.map((template) => ({
  ...template,
  design: template.id,
}));

function replyName(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  return (raw ?? "").replace(/[^\p{L}\p{M}\p{N}\s.'’-]/gu, "").trim().slice(0, 40);
}

export default async function TemplatesPage({
  searchParams,
}: {
  searchParams: Promise<{ replyTo?: string; reply?: string }>;
}) {
  const params = await searchParams;
  const replyTo = replyName(params.replyTo);
  const sendBack = params.reply === "1" || Boolean(replyTo);

  if (!isSupabaseConfigured()) {
    return <TemplateGallery templates={designed} signedIn={false} replyTo={replyTo} sendBack={sendBack} />;
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data } = await supabase
    .from("templates")
    .select("id, name, category, description, template_config")
    .eq("is_active", true)
    .order("category");

  const fromDatabase: GalleryTemplate[] = (data ?? []).flatMap((template) => {
    const design = template.template_config?.design;
    if (typeof design !== "string") return [];
    return [{
      id: template.id,
      name: template.name,
      category: template.category,
      tagline: template.description,
      mood: template.category,
      design,
    }];
  });

  const seen = new Set(fromDatabase.map((template) => template.design));
  const templates = [...fromDatabase, ...designed.filter((template) => !seen.has(template.design))];

  return <TemplateGallery templates={templates} signedIn={Boolean(user)} replyTo={replyTo} sendBack={sendBack} />;
}
