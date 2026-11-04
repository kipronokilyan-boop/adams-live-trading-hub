import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "GainwiseFX | Advanced AI Trading Platform" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {  } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div id="initial-loader">
        <div className="text-center [color:white]">
          <div className="loader-spinner" data-site-import-responsive="4" />
          <div className="loader-text">Something went wrong while loading this page.</div>
          <div className="loader-subtext">Please refresh and try again.</div>
          <button className="loader-retry" id="initial-loader-retry" type="button" data-site-import-responsive="8">
                Refresh and try again
              </button>
        </div>
      </div>
      <div id="root" />
    </>
  );
}
