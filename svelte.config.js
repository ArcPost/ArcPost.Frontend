import adapter from "@sveltejs/adapter-auto";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    adapter: adapter(),

    experimental: {
      tracing: {
        server: true
      },

      instrumentation: {
        server: true
      }
    }
  },
  compilerOptions: {
    experimental: {
      async: true
    }
  }
};

export default config;