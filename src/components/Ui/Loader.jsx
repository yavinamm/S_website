"use client";

import { usePathname, useSearchParams } from "next/navigation";
import React, { useEffect, useState, Suspense } from "react";

const LoaderContent = () => {
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    setIsLoading(false);
  }, [pathname, searchParams]);

  return (
    <>
      {isLoading && (
        <div className="w-screen h-screen fixed grid place-content-center z-50 top-0 left-0 bg-[#222222]">
          <div className="scale-[200%]">
            <span className="loader"></span>
          </div>
        </div>
      )}
    </>
  );
};

const Loader = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoaderContent />
    </Suspense>
  );
};

export default Loader;
