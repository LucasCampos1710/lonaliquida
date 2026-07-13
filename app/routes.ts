import {
  type RouteConfig,
  route,
  index,
  layout,
  prefix,
} from "@react-router/dev/routes";

export default [
  layout("routes/site-layout.tsx", [
    index("routes/home.tsx"),
    route("produtos", "routes/produtos.tsx"),
    route("produtos/:slug", "routes/produto.$slug.tsx"),
    route("calculadora", "routes/calculadora.tsx"),
    route("blog", "routes/blog._index.tsx"),
    route("blog/:slug", "routes/blog.$slug.tsx"),
    route("contato", "routes/contato.tsx"),
  ]),

  route("admin/login", "routes/admin.login.tsx"),
  route("admin/logout", "routes/admin.logout.tsx"),
  ...prefix("admin", [
    layout("routes/admin.tsx", [
      index("routes/admin._index.tsx"),
      route("posts", "routes/admin.posts.tsx"),
      route("posts/novo", "routes/admin.posts.novo.tsx"),
      route("posts/:id", "routes/admin.posts.$id.tsx"),
    ]),
  ]),
] satisfies RouteConfig;
