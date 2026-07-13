import type { Route } from "./+types/admin.logout";
import { destroySession } from "~/lib/session.server";

export async function action({ request }: Route.ActionArgs) {
  return destroySession(request);
}

export async function loader({ request }: Route.LoaderArgs) {
  return destroySession(request);
}
