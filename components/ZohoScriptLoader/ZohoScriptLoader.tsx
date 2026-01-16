"use client";

import { useEffect } from "react";

export default function ZohoSalesIQ() {
  useEffect(() => {
  
    if (!document.getElementById("zsiqscript")) {
      const script = document.createElement("script");
      script.defer = true;
      script.id = "zsiqscript";
      script.src =
        "https://salesiq.zohopublic.com/widget?widgetcode=e363f908eae19421f66f7f4a6260531facb5c20d0cfe9f648a861f090f0e9352bfd7e36d3241c3ef7132ad6806e2d2ff";
      document.body.appendChild(script);
    }


    const trackVisitor = () => {
      try {
        const $zoho = (window as any).$zoho || {};
        $zoho.salesiq = $zoho.salesiq || {
          widgetcode:
            "e363f908eae19421f66f7f4a6260531facb5c20d0cfe9f648a861f090f0e9352bfd7e36d3241c3ef7132ad6806e2d2ff",
          values: {},
          ready: function () {
            $zoho.salesiq.floatbutton.visible("hide");
          },
        };
       // @ts-ignore
        const form = document.forms["WebToLeads4937518000000387005"];
        if (!form) return;

        const LDTuvidObj = form["LDTuvid"];
        if (LDTuvidObj) {
          LDTuvidObj.value = $zoho.salesiq.visitor.uniqueid();
        }

        const firstnameObj = form["First Name"];
        const emailObj = form["Email"];

        if (firstnameObj) {
          $zoho.salesiq.visitor.name(firstnameObj.value);
        }

        if (emailObj) {
          $zoho.salesiq.visitor.email(emailObj.value);
        }
      } catch (e) {
        console.error("Zoho SalesIQ visitor tracking failed", e);
      }
    };


    window.addEventListener("load", trackVisitor);

    return () => {
      window.removeEventListener("load", trackVisitor);
    };
  }, []);

  return null;
}
