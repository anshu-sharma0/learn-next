import React, { Suspense } from "react";

const LazyLoading = React.lazy(() =>
  import("../component/lazy/lazyLoading")
);

const Lazy = () => {
  return (
    <div>
      <h1>Lazy Loading Component</h1>

      <Suspense fallback={<div className="animate-pulse">Loading...</div>}>
        <LazyLoading />
      </Suspense>
    </div>
  );
};

export default Lazy;