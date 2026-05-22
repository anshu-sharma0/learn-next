type Label = string;

export const startTimer = (label: Label) => {
  const start = performance.now();

  return {
    end: () => {
      const end = performance.now();
      const duration = end - start;

      console.log(`⏱️ ${label} took ${duration.toFixed(2)} ms`);

      return duration;
    },
  };
};