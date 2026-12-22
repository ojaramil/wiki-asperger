import { getCollection } from 'astro:content';

const SITE = 'https://wiki.aspergerparaasperger.org';

export async function GET() {
  const entries = await getCollection('wiki');
  const porCluster = new Map<string, typeof entries>();
  for (const e of entries) {
    const lista = porCluster.get(e.data.cluster) ?? [];
    lista.push(e);
    porCluster.set(e.data.cluster, lista);
  }

  const secciones = [...porCluster.entries()]
    .sort(([a], [b]) => a.localeCompare(b, 'es'))
    .map(([cluster, lista]) => {
      const items = lista
        .sort((a, b) => a.data.title.localeCompare(b.data.title, 'es'))
        .map((e) => `- [${e.data.title}](${SITE}/${e.slug}): ${e.data.description}`)
        .join('\n');
      return `## ${cluster}\n${items}`;
    })
    .join('\n\n');

  const texto = `# Wiki Asperger para Asperger

> Wiki en español sobre el perfil Asperger, escrita desde la experiencia de personas Asperger. Explica comunicación, regulación emocional, vida social, trabajo, pareja y diagnóstico, con soluciones prácticas. Forma parte de Asperger para Asperger (https://www.aspergerparaasperger.org).

- Sitio principal: https://www.aspergerparaasperger.org
- Mapa del sitio: ${SITE}/sitemap-index.xml

${secciones}
`;

  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
