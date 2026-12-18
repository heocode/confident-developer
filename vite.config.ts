import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
    const environment = loadEnv(mode, process.cwd(), "");

    return {
        plugins: [react()],
        server: {
            proxy: {
                "/api": {
                    target:
                        environment.API_PROXY_TARGET ||
                        "https://confidentdeveloper-api.onrender.com",
                    changeOrigin: true,
                },
            },
        },
    };
});
