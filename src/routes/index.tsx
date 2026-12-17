import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Your Browsing Activity Has Been Paused" }] }),
  staticData: { importedDocument: { html: {  }, body: { "style": { margin: "0px" } } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div className="lov-shadow-0" {...({ ip: "54.185.107.147", rid: "902657af-9459-4c3d-a240-45b615dd4cd5", "dbp-with-signin": "", reload: "true" } as any)}>
        <div className="bg" data-ce-shadow-root="lov-shadow-0" />
        <div className="lg" data-ce-shadow-root="lov-shadow-0" />
        <div className={"\x63ontainer"} data-ce-shadow-root="lov-shadow-0">
          <div id="boxes_container" data-ce-shadow-root="lov-shadow-0">
            <div className="box" data-ce-shadow-root="lov-shadow-0">
              <div className="c1" id="t1" data-ce-shadow-root="lov-shadow-0">
                              Your Browsing Activity Has Been Paused
                          </div>
              <div className="c2" id="t2" data-ce-shadow-root="lov-shadow-0">
                              We've detected unusual behavior on either your network or your browser.<p className="[font-weight:bold]" style={{ color: "black" }} data-ce-shadow-root="lov-shadow-0">To resolve this:</p></div>
              <ul className="c3" id="t3" data-ce-shadow-root="lov-shadow-0">
                <li data-ce-shadow-root="lov-shadow-0">Sign in to your account if you haven't already</li>
                <li data-ce-shadow-root="lov-shadow-0">Change your Wi-Fi or cellular network</li>
                <li data-ce-shadow-root="lov-shadow-0">Switch devices or move to a different location if possible</li>
              </ul>
              <div className="c4" id="t4" data-ce-shadow-root="lov-shadow-0" />
            </div>
            <div className="be" data-ce-shadow-root="lov-shadow-0" />
            <div className="box2" data-ce-shadow-root="lov-shadow-0">
              <div className="c5" id="t5" data-ce-shadow-root="lov-shadow-0">
                              54.185.107.147
                          </div>
              <div className="c6" id="t6" data-ce-shadow-root="lov-shadow-0">
                              902657af-9459-4c3d-a240-45b615dd4cd5
                          </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
