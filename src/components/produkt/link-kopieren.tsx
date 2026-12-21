"use client";

import { useState } from "react";

import { Icon } from "@/components/ui/icons";
import { kanonischeAdresse } from "@/lib/seiten";

export function LinkKopieren() {
  const [kopiert, setKopiert] = useState(false);

  const kopiere = async () => {
    try {
      await navigator.clipboard.writeText(kanonischeAdresse("/unternehmen"));
      setKopiert(true);
    } catch {
      // Ohne Zugriff auf die Zwischenablage keine falsche Erfolgsmeldung.
      setKopiert(false);
    }
  };

  return (
    <button type="button" onClick={kopiere} className="btn btn-p">
      <Icon name="kopieren" strich={1.8} />
      <span aria-live="polite">
        {kopiert ? "Link kopiert" : "Link für meinen Arbeitgeber kopieren"}
      </span>
    </button>
  );
}
