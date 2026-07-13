import { Client } from "@notionhq/client";
import type {
  PageObjectResponse,
  QueryDatabaseParameters,
} from "@notionhq/client/build/src/api-endpoints";

/**
 * O blog usa o Notion como CMS: cada post é uma página em um Database do
 * Notion com as propriedades abaixo. O admin dashboard cria/edita páginas
 * por esta API em vez de reimplementar um editor de conteúdo.
 *
 * Propriedades esperadas no Database do Notion:
 *  - Título      (title)
 *  - Slug        (rich_text)
 *  - Resumo      (rich_text)
 *  - Capa        (url)
 *  - Publicado   (checkbox)
 *  - Data        (date)      -> preenchida automaticamente na publicação
 *
 * O conteúdo do post é salvo como um bloco de parágrafo no corpo da página
 * (ver `conteudo` em createPost/updatePost). Para posts mais ricos, edite
 * diretamente pelo Notion — o site sempre reflete o estado mais recente.
 */

export type BlogPost = {
  id: string;
  titulo: string;
  slug: string;
  resumo: string;
  capaUrl: string | null;
  publicado: boolean;
  dataPublicacao: string | null;
  conteudo: string;
};

function getClient() {
  const token = process.env.NOTION_TOKEN;
  if (!token) {
    throw new Error(
      "NOTION_TOKEN não configurado. Defina a variável de ambiente para habilitar o blog."
    );
  }
  return new Client({ auth: token });
}

function getDatabaseId() {
  const id = process.env.NOTION_DATABASE_ID;
  if (!id) {
    throw new Error("NOTION_DATABASE_ID não configurado.");
  }
  return id;
}

function richText(page: PageObjectResponse, prop: string): string {
  const value = page.properties[prop];
  if (!value) return "";
  if (value.type === "rich_text") {
    return value.rich_text.map((t) => t.plain_text).join("");
  }
  if (value.type === "title") {
    return value.title.map((t) => t.plain_text).join("");
  }
  return "";
}

function mapPage(page: PageObjectResponse): BlogPost {
  const capa = page.properties["Capa"];
  const publicado = page.properties["Publicado"];
  const data = page.properties["Data"];

  return {
    id: page.id,
    titulo: richText(page, "Título"),
    slug: richText(page, "Slug"),
    resumo: richText(page, "Resumo"),
    capaUrl: capa?.type === "url" ? capa.url : null,
    publicado: publicado?.type === "checkbox" ? publicado.checkbox : false,
    dataPublicacao:
      data?.type === "date" && data.date ? data.date.start : null,
    conteudo: "",
  };
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const notion = getClient();
  const query: QueryDatabaseParameters = {
    database_id: getDatabaseId(),
    filter: { property: "Publicado", checkbox: { equals: true } },
    sorts: [{ property: "Data", direction: "descending" }],
  };
  const response = await notion.databases.query(query);
  return response.results
    .filter((p): p is PageObjectResponse => "properties" in p)
    .map(mapPage);
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const notion = getClient();
  const response = await notion.databases.query({
    database_id: getDatabaseId(),
    sorts: [{ timestamp: "created_time", direction: "descending" }],
  });
  return response.results
    .filter((p): p is PageObjectResponse => "properties" in p)
    .map(mapPage);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const notion = getClient();
  const response = await notion.databases.query({
    database_id: getDatabaseId(),
    filter: { property: "Slug", rich_text: { equals: slug } },
  });
  const page = response.results.find(
    (p): p is PageObjectResponse => "properties" in p
  );
  if (!page) return null;

  const blocks = await notion.blocks.children.list({ block_id: page.id });
  const conteudo = blocks.results
    .map((block) =>
      "type" in block && block.type === "paragraph"
        ? block.paragraph.rich_text.map((t) => t.plain_text).join("")
        : ""
    )
    .filter(Boolean)
    .join("\n\n");

  return { ...mapPage(page), conteudo };
}

export async function getPostById(id: string): Promise<BlogPost | null> {
  const notion = getClient();
  const page = await notion.pages.retrieve({ page_id: id });
  if (!("properties" in page)) return null;

  const blocks = await notion.blocks.children.list({ block_id: id });
  const conteudo = blocks.results
    .map((block) =>
      "type" in block && block.type === "paragraph"
        ? block.paragraph.rich_text.map((t) => t.plain_text).join("")
        : ""
    )
    .filter(Boolean)
    .join("\n\n");

  return { ...mapPage(page), conteudo };
}

function slugify(titulo: string) {
  return titulo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function createPost(input: {
  titulo: string;
  resumo: string;
  conteudo: string;
  capaUrl?: string;
  publicado: boolean;
}) {
  const notion = getClient();
  const slug = slugify(input.titulo);

  return notion.pages.create({
    parent: { database_id: getDatabaseId() },
    properties: {
      Título: { title: [{ text: { content: input.titulo } }] },
      Slug: { rich_text: [{ text: { content: slug } }] },
      Resumo: { rich_text: [{ text: { content: input.resumo } }] },
      ...(input.capaUrl ? { Capa: { url: input.capaUrl } } : {}),
      Publicado: { checkbox: input.publicado },
      ...(input.publicado
        ? { Data: { date: { start: new Date().toISOString() } } }
        : {}),
    },
    children: input.conteudo
      .split("\n\n")
      .filter(Boolean)
      .map((paragrafo) => ({
        object: "block" as const,
        type: "paragraph" as const,
        paragraph: {
          rich_text: [{ type: "text" as const, text: { content: paragrafo } }],
        },
      })),
  });
}

export async function setPublicado(id: string, publicado: boolean) {
  const notion = getClient();
  return notion.pages.update({
    page_id: id,
    properties: {
      Publicado: { checkbox: publicado },
      ...(publicado
        ? { Data: { date: { start: new Date().toISOString() } } }
        : {}),
    },
  });
}

export async function deletePost(id: string) {
  const notion = getClient();
  return notion.pages.update({ page_id: id, archived: true });
}
