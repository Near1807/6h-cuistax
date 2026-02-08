"use client";
import { useEffect, useState } from "react";

export function Alert({
  param,
}: {
  param: Record<string, string | undefined> | undefined;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (param?.deleted === "true") {
      setVisible(true);

      const timer = setTimeout(() => {
        setVisible(false);
      }, 3000); // ⏱ 3 seconds

      return () => clearTimeout(timer);
    }
  }, [param]);

  if (!visible) return null;

  return (
    <div className="fixed top-4 right-4 p-3 bg-red-100 text-red-800 rounded-md border border-red-200 shadow-md animate-fade">
      Élément supprimé avec succès
    </div>
  );
}
