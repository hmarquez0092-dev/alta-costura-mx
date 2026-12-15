import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "@/App";
import { pageMeta } from "@/lib/pageMeta";

export async function render(location, content) {
  const { prelude } = await prerenderToNodeStream(
    <App Router={StaticRouter} location={location} initialContent={content} />,
    { onError(error) { throw error; } }
  );
  let markup = "";
  prelude.setEncoding("utf8");
  for await (const chunk of prelude) markup += chunk;
  return { markup, meta: pageMeta(location, content) };
}
