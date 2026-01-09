"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function PageLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 750); // Duration matches the animation

    return () => {
      clearTimeout(timer);
    };
  }, [pathname]);

  return (
    <div className="page-loader">
      {loading && <div className="page-loader-bar"></div>}
    </div>
  );
}
