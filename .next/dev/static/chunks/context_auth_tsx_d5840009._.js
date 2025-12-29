(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/context/auth.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const ctx = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function useLocalStorage(key) {
    const get = ()=>{
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : null;
        } catch  {
            return null;
        }
    };
    const set = (val)=>localStorage.setItem(key, JSON.stringify(val));
    return {
        get,
        set
    };
}
function AuthProvider({ children }) {
    _s();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const usersStore = useLocalStorage("sg_users");
    const sessionStore = useLocalStorage("sg_session");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            const s = sessionStore.get();
            if (s?.user) setUser(s.user);
        }
    }["AuthProvider.useEffect"], []);
    async function login(email, password) {
        const users = usersStore.get() || [];
        const found = users.find((u)=>u.email === email && u.password === password);
        if (found) {
            setUser(found);
            sessionStore.set({
                user: found
            });
            return true;
        }
        return false;
    }
    async function signup(payload) {
        const users = usersStore.get() || [];
        const exists = users.some((u)=>u.email === payload.email);
        if (exists) return false;
        const id = `U-${Date.now()}`;
        const newUser = {
            id,
            ...payload
        };
        users.push(newUser);
        usersStore.set(users);
        setUser(newUser);
        sessionStore.set({
            user: newUser
        });
        return true;
    }
    function logout() {
        setUser(null);
        sessionStore.set(null);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ctx.Provider, {
        value: {
            user,
            login,
            signup,
            logout
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/auth.tsx",
        lineNumber: 73,
        columnNumber: 10
    }, this);
}
_s(AuthProvider, "KSgoYekYlGGIazFHxpIVoXF6CVc=", false, function() {
    return [
        useLocalStorage,
        useLocalStorage
    ];
});
_c = AuthProvider;
function useAuth() {
    _s1();
    const c = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ctx);
    if (!c) throw new Error("useAuth must be used within AuthProvider");
    return c;
}
_s1(useAuth, "rCFJOMMDYLWM7qBzTJAGkiO6eRA=");
var _c;
__turbopack_context__.k.register(_c, "AuthProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=context_auth_tsx_d5840009._.js.map