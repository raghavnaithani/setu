(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/node_modules/leaflet/dist/leaflet-src.js [app-client] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.resolve().then(() => {
        return parentImport("[project]/node_modules/leaflet/dist/leaflet-src.js [app-client] (ecmascript)");
    });
});
}),
"[project]/node_modules/leaflet.markercluster/dist/leaflet.markercluster-src.js [app-client] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "static/chunks/node_modules_leaflet_markercluster_dist_leaflet_markercluster-src_f687689d.js",
  "static/chunks/node_modules_leaflet_markercluster_dist_leaflet_markercluster-src_b4b75b6d.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[project]/node_modules/leaflet.markercluster/dist/leaflet.markercluster-src.js [app-client] (ecmascript)");
    });
});
}),
"[project]/node_modules/react-leaflet/lib/index.js [app-client] (ecmascript, next/dynamic entry, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "static/chunks/node_modules_729366b6._.js",
  "static/chunks/node_modules_react-leaflet_lib_index_52e6258c.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[project]/node_modules/react-leaflet/lib/index.js [app-client] (ecmascript, next/dynamic entry)");
    });
});
}),
"[project]/components/ui/heat-layer.tsx [app-client] (ecmascript, next/dynamic entry, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "static/chunks/_7c008b2b._.js",
  "static/chunks/components_ui_heat-layer_tsx_f415c38b._.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[project]/components/ui/heat-layer.tsx [app-client] (ecmascript, next/dynamic entry)");
    });
});
}),
]);