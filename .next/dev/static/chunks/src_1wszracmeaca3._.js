(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/layout/FooterSocialLinks.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FooterSocialLinks
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api/services.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
// src/components/layout/FooterSocialLinks.tsx
"use client";
;
;
const DEFAULT_SOCIALS = [
    {
        id: "ig",
        title: "Instagram",
        icon: "instagram",
        linkUrl: "https://instagram.com"
    },
    {
        id: "fb",
        title: "Facebook",
        icon: "facebook",
        linkUrl: "https://facebook.com"
    },
    {
        id: "yt",
        title: "YouTube",
        icon: "youtube",
        linkUrl: "https://youtube.com"
    },
    {
        id: "pi",
        title: "Pinterest",
        icon: "pinterest",
        linkUrl: "https://pinterest.com"
    },
    {
        id: "wa",
        title: "WhatsApp",
        icon: "whatsapp",
        linkUrl: "https://wa.me/919876543210"
    }
];
function renderSocialIcon(iconKey) {
    const key = iconKey.toLowerCase().trim();
    if (key.includes("insta")) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "16",
            height: "16",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "3",
                    y: "3",
                    width: "18",
                    height: "18",
                    rx: "5"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                    lineNumber: 28,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "12",
                    r: "4"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                    lineNumber: 29,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "17.5",
                    cy: "6.5",
                    r: "0.8",
                    fill: "currentColor",
                    stroke: "none"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
            lineNumber: 27,
            columnNumber: 7
        }, this);
    }
    if (key.includes("face") || key === "fb") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "16",
            height: "16",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3Z"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                lineNumber: 37,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
            lineNumber: 36,
            columnNumber: 7
        }, this);
    }
    if (key.includes("you") || key === "yt") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "16",
            height: "16",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "2.5",
                    y: "5.5",
                    width: "19",
                    height: "13",
                    rx: "3.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                    lineNumber: 44,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m10 9.5 5 2.5-5 2.5v-5Z",
                    fill: "currentColor",
                    stroke: "none"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                    lineNumber: 45,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
            lineNumber: 43,
            columnNumber: 7
        }, this);
    }
    if (key.includes("pin")) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "16",
            height: "16",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "12",
                    r: "9"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                    lineNumber: 52,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M11 19l1.5-6.5m0 0a3 3 0 1 1 4.2-.8c-.5 1.8-1.8 2.8-3 2.5a1.6 1.6 0 0 1-1.2-1.7"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
            lineNumber: 51,
            columnNumber: 7
        }, this);
    }
    if (key.includes("whats") || key === "wa") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "16",
            height: "16",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                    lineNumber: 60,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M9.5 9.5c.3 1.4 1.6 3.2 3.4 4.2l1.2-1c.2-.2.5-.2.8 0l1.4.8"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                    lineNumber: 61,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
            lineNumber: 59,
            columnNumber: 7
        }, this);
    }
    if (key.includes("twit") || key === "x") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "15",
            height: "15",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 4l16 16M20 4 4 20"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                lineNumber: 68,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
            lineNumber: 67,
            columnNumber: 7
        }, this);
    }
    if (key.includes("linked")) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "15",
            height: "15",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.6",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "3",
                    y: "3",
                    width: "18",
                    height: "18",
                    rx: "3"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                    lineNumber: 75,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M8 11v5M8 8v.01M12 16v-5m0 2a2 2 0 0 1 4 0v3"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                    lineNumber: 76,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
            lineNumber: 74,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "15",
        height: "15",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.6",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "9"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
function FooterSocialLinks() {
    _s();
    const [links, setLinks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(DEFAULT_SOCIALS);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FooterSocialLinks.useEffect": ()=>{
            let active = true;
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cmsApi"].getSocialLinks().then({
                "FooterSocialLinks.useEffect": (res)=>{
                    if (!active) return;
                    const list = Array.isArray(res) ? res : res.items ?? res.socialLinks ?? [];
                    const activeLinks = list.filter({
                        "FooterSocialLinks.useEffect.activeLinks": (item)=>item.isActive !== false && item.linkUrl
                    }["FooterSocialLinks.useEffect.activeLinks"]).sort({
                        "FooterSocialLinks.useEffect.activeLinks": (a, b)=>(a.displayOrder ?? 0) - (b.displayOrder ?? 0)
                    }["FooterSocialLinks.useEffect.activeLinks"]).map({
                        "FooterSocialLinks.useEffect.activeLinks": (item)=>({
                                id: item._id,
                                title: item.title,
                                icon: item.icon || item.title,
                                linkUrl: item.linkUrl
                            })
                    }["FooterSocialLinks.useEffect.activeLinks"]);
                    if (activeLinks.length > 0) setLinks(activeLinks);
                }
            }["FooterSocialLinks.useEffect"]).catch({
                "FooterSocialLinks.useEffect": ()=>{
                // Keep default icons when backend is offline
                }
            }["FooterSocialLinks.useEffect"]);
            return ({
                "FooterSocialLinks.useEffect": ()=>{
                    active = false;
                }
            })["FooterSocialLinks.useEffect"];
        }
    }["FooterSocialLinks.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mt-6 flex flex-wrap items-center gap-2.5",
        "aria-label": "Social media",
        children: links.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: s.linkUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": s.title,
                title: s.title,
                className: "flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF8F5]/20 text-[#FAF8F5]/75 transition-colors hover:border-[#B89758] hover:bg-[#B89758]/15 hover:text-[#B89758]",
                children: renderSocialIcon(s.icon)
            }, s.id, false, {
                fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
                lineNumber: 122,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/layout/FooterSocialLinks.tsx",
        lineNumber: 120,
        columnNumber: 5
    }, this);
}
_s(FooterSocialLinks, "rJDvxLS8rTt+CVRlIlO9uoqXM7o=");
_c = FooterSocialLinks;
var _c;
__turbopack_context__.k.register(_c, "FooterSocialLinks");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/layout/Navbar.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/store.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Drawer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Drawer.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$NavbarSearch$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/NavbarSearch.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/products.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
// src/components/layout/Navbar.tsx
"use client";
;
;
;
;
;
;
;
const NAV_ITEMS = [
    {
        href: "/",
        label: "Home",
        shortLabel: "Home",
        isBridal: false
    },
    {
        href: "/collection/rings",
        label: "Rings",
        shortLabel: "Rings",
        isBridal: false
    },
    {
        href: "/collection/necklaces",
        label: "Necklaces",
        shortLabel: "Necklaces",
        isBridal: false
    },
    {
        href: "/collection/earrings",
        label: "Earrings",
        shortLabel: "Earrings",
        isBridal: false
    },
    {
        href: "/collection/bangles-bracelets",
        label: "Bangles & Bracelets",
        shortLabel: "Bangles",
        isBridal: false
    },
    {
        href: "/collection/mangalsutras",
        label: "Mangalsutras",
        shortLabel: "Mangalsutras",
        isBridal: false
    },
    {
        href: "/collection/bridal-sets",
        label: "Bridal",
        shortLabel: "Bridal",
        isBridal: true
    }
];
function Navbar() {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const { cartCount, wishlist, orders, profile, isAuthenticated, authUser, clearProfile } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    const [profileOpen, setProfileOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mobileMenuOpen, setMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const closeTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const openProfileMenu = ()=>{
        if (closeTimer.current) {
            clearTimeout(closeTimer.current);
            closeTimer.current = null;
        }
        setProfileOpen(true);
    };
    const scheduleCloseProfileMenu = ()=>{
        if (closeTimer.current) clearTimeout(closeTimer.current);
        closeTimer.current = setTimeout(()=>setProfileOpen(false), 120);
    };
    const displayName = authUser?.name || profile.fullName.trim();
    const firstName = displayName.split(" ")[0];
    const greeting = firstName ? `Hi, ${firstName}` : "Aurelia Guest";
    const subtitle = authUser?.email || profile.email.trim() || "Sign in for full access";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-50 border-b border-[#141414]/8 bg-[#FAF8F5]/95 backdrop-blur-md",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "container-luxury flex h-16 items-center justify-between gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "shrink-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "heading-serif text-2xl font-semibold tracking-[0.12em] text-[#141414]",
                            children: "AURELIA"
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Navbar.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Categories",
                        className: "hidden items-center gap-3.5 lg:flex xl:gap-5",
                        children: NAV_ITEMS.map((item)=>{
                            const active = pathname === item.href;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: item.href,
                                className: `relative whitespace-nowrap py-1 text-[13px] font-medium tracking-wide transition-colors ${active ? "text-[#141414]" : item.isBridal ? "text-[#B89758] hover:opacity-80" : "text-[#141414]/70 hover:text-[#B89758]"}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "xl:hidden",
                                        children: item.shortLabel
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 94,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden xl:inline",
                                        children: item.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 95,
                                        columnNumber: 17
                                    }, this),
                                    active && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#B89758]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 97,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, item.href, true, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 83,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.tsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$NavbarSearch$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                className: "hidden lg:block lg:w-36 xl:w-52"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 107,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/wishlist",
                                "aria-label": "Wishlist",
                                className: "relative hidden text-[#141414] transition-opacity hover:opacity-60 lg:block",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "20",
                                        height: "20",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "1.5",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                            lineNumber: 116,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 115,
                                        columnNumber: 13
                                    }, this),
                                    wishlist.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B89758] px-1 text-[9px] font-bold text-white",
                                        children: wishlist.length
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 119,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 110,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/cart",
                                "aria-label": "Cart",
                                className: "relative text-[#141414] transition-opacity hover:opacity-60",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "20",
                                        height: "20",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "1.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M6 7h12l1 13H5L6 7Z"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                                lineNumber: 132,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M9 7a3 3 0 0 1 6 0"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                                lineNumber: 133,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 131,
                                        columnNumber: 13
                                    }, this),
                                    cartCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#141414] px-1 text-[9px] font-bold text-white",
                                        children: cartCount
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 136,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 126,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/wishlist",
                                "aria-label": "Wishlist",
                                className: "relative text-[#141414] transition-opacity hover:opacity-60 lg:hidden",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "20",
                                        height: "20",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "1.5",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                            lineNumber: 149,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 148,
                                        columnNumber: 13
                                    }, this),
                                    wishlist.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B89758] px-1 text-[9px] font-bold text-white",
                                        children: wishlist.length
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 152,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 143,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-label": "Open menu",
                                "aria-expanded": mobileMenuOpen,
                                onClick: ()=>setMobileMenuOpen(true),
                                className: "flex items-center text-[#141414] transition-opacity hover:opacity-60 lg:hidden",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    width: "22",
                                    height: "22",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "1.6",
                                    strokeLinecap: "round",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M4 7h16M4 12h16M4 17h16"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 167,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                    lineNumber: 166,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 159,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative hidden lg:block",
                                onMouseEnter: openProfileMenu,
                                onMouseLeave: scheduleCloseProfileMenu,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/profile",
                                        "aria-label": "Profile",
                                        "aria-expanded": profileOpen,
                                        onFocus: openProfileMenu,
                                        className: "flex items-center text-[#141414] transition-opacity hover:opacity-60",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: "20",
                                            height: "20",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "1.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                    cx: "12",
                                                    cy: "8",
                                                    r: "4"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                    lineNumber: 185,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "M4 20c1.8-3.8 5-5.5 8-5.5s6.2 1.7 8 5.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                    lineNumber: 186,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                            lineNumber: 184,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 177,
                                        columnNumber: 13
                                    }, this),
                                    profileOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute right-0 top-full z-50 w-60 pt-3",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "animate-[fadeIn_160ms_ease-out] overflow-hidden rounded-2xl border border-[#141414]/10 bg-white shadow-xl",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "border-b border-[#141414]/8 px-4 py-3.5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "truncate text-sm font-semibold text-[#141414]",
                                                            children: greeting
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                                            lineNumber: 194,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-0.5 truncate text-xs text-[#141414]/50",
                                                            children: subtitle
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                                            lineNumber: 197,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                    lineNumber: 193,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                                    className: "py-1.5 text-[13px]",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                            href: "/profile",
                                                            onClick: ()=>setProfileOpen(false),
                                                            className: "flex items-center gap-3 px-4 py-2.5 text-[#141414]/85 transition-colors hover:bg-[#FAF8F5] hover:text-[#141414]",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                    width: "16",
                                                                    height: "16",
                                                                    viewBox: "0 0 24 24",
                                                                    fill: "none",
                                                                    stroke: "currentColor",
                                                                    strokeWidth: "1.5",
                                                                    className: "text-[#141414]/60",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                            cx: "12",
                                                                            cy: "8",
                                                                            r: "4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                            lineNumber: 209,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                            d: "M4 20c1.8-3.8 5-5.5 8-5.5s6.2 1.7 8 5.5"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                            lineNumber: 210,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                    lineNumber: 208,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "My Profile"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                    lineNumber: 212,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                                            lineNumber: 203,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                            href: "/profile?tab=orders",
                                                            onClick: ()=>setProfileOpen(false),
                                                            className: "flex items-center justify-between px-4 py-2.5 text-[#141414]/85 transition-colors hover:bg-[#FAF8F5] hover:text-[#141414]",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "flex items-center gap-3",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                            width: "16",
                                                                            height: "16",
                                                                            viewBox: "0 0 24 24",
                                                                            fill: "none",
                                                                            stroke: "currentColor",
                                                                            strokeWidth: "1.5",
                                                                            className: "text-[#141414]/60",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                    d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                                    lineNumber: 222,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                    d: "m3.3 7 8.7 5 8.7-5M12 22V12"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                                    lineNumber: 223,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                            lineNumber: 221,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            children: "My Orders"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                            lineNumber: 225,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                    lineNumber: 220,
                                                                    columnNumber: 23
                                                                }, this),
                                                                orders.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "rounded-full bg-[#B89758]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#B89758]",
                                                                    children: orders.length
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                    lineNumber: 228,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                                            lineNumber: 215,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                            href: "/wishlist",
                                                            onClick: ()=>setProfileOpen(false),
                                                            className: "flex items-center justify-between px-4 py-2.5 text-[#141414]/85 transition-colors hover:bg-[#FAF8F5] hover:text-[#141414]",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "flex items-center gap-3",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                            width: "16",
                                                                            height: "16",
                                                                            viewBox: "0 0 24 24",
                                                                            fill: "none",
                                                                            stroke: "currentColor",
                                                                            strokeWidth: "1.5",
                                                                            className: "text-[#141414]/60",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                d: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                                lineNumber: 241,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                            lineNumber: 240,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            children: "My Wishlist"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                            lineNumber: 243,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                    lineNumber: 239,
                                                                    columnNumber: 23
                                                                }, this),
                                                                wishlist.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "rounded-full bg-[#B89758]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#B89758]",
                                                                    children: wishlist.length
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                    lineNumber: 246,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                                            lineNumber: 234,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                            href: "/profile?tab=addresses",
                                                            onClick: ()=>setProfileOpen(false),
                                                            className: "flex items-center gap-3 px-4 py-2.5 text-[#141414]/85 transition-colors hover:bg-[#FAF8F5] hover:text-[#141414]",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                    width: "16",
                                                                    height: "16",
                                                                    viewBox: "0 0 24 24",
                                                                    fill: "none",
                                                                    stroke: "currentColor",
                                                                    strokeWidth: "1.5",
                                                                    className: "text-[#141414]/60",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                            d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                            lineNumber: 258,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                            cx: "12",
                                                                            cy: "10",
                                                                            r: "3"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                            lineNumber: 259,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                    lineNumber: 257,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "My Addresses"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                    lineNumber: 261,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                                            lineNumber: 252,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                    lineNumber: 202,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "border-t border-[#141414]/8 py-1.5",
                                                    children: isAuthenticated ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>{
                                                            clearProfile();
                                                            setProfileOpen(false);
                                                        },
                                                        className: "flex w-full items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-red-600 transition-colors hover:bg-red-50/70",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                width: "16",
                                                                height: "16",
                                                                viewBox: "0 0 24 24",
                                                                fill: "none",
                                                                stroke: "currentColor",
                                                                strokeWidth: "1.5",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                        d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                        lineNumber: 276,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                        d: "m16 17 5-5-5-5"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                        lineNumber: 277,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                        d: "M21 12H9"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                        lineNumber: 278,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                lineNumber: 275,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Logout"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                lineNumber: 280,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                                        lineNumber: 267,
                                                        columnNumber: 23
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/auth",
                                                        onClick: ()=>setProfileOpen(false),
                                                        className: "flex w-full items-center gap-3 px-4 py-2.5 text-[13px] font-semibold text-[#B89758] transition-colors hover:bg-[#FAF8F5]",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                width: "16",
                                                                height: "16",
                                                                viewBox: "0 0 24 24",
                                                                fill: "none",
                                                                stroke: "currentColor",
                                                                strokeWidth: "1.5",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                        d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                        lineNumber: 289,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                        d: "m10 17 5-5-5-5"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                        lineNumber: 290,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                        d: "M15 12H3"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                        lineNumber: 291,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                lineNumber: 288,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Sign In / Register"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                                                lineNumber: 293,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                                        lineNumber: 283,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                    lineNumber: 265,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                            lineNumber: 192,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 191,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 172,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Navbar.tsx",
                        lineNumber: 106,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Drawer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                open: mobileMenuOpen,
                onClose: ()=>setMobileMenuOpen(false),
                side: "right",
                title: "Navigation Menu",
                widthClassName: "w-[60%] min-w-[220px] max-w-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between border-b border-[#141414]/10 px-3.5 py-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "heading-serif text-lg font-semibold tracking-[0.12em]",
                                children: "AURELIA"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 313,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-label": "Close menu",
                                onClick: ()=>setMobileMenuOpen(false),
                                className: "p-1 text-[#141414]/70 hover:text-[#141414]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    width: "20",
                                    height: "20",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "1.6",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M6 6l12 12M18 6 6 18"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 323,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                    lineNumber: 322,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 316,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Navbar.tsx",
                        lineNumber: 312,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 overflow-y-auto px-3 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$NavbarSearch$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                onNavigate: ()=>setMobileMenuOpen(false),
                                className: "mb-4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 330,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-4 rounded-2xl border border-[#141414]/8 bg-white px-3 py-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "truncate text-sm font-semibold text-[#141414]",
                                        children: greeting
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 334,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-0.5 truncate text-xs text-[#141414]/50",
                                        children: subtitle
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 335,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-3 flex gap-2",
                                        children: isAuthenticated ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/profile",
                                                    onClick: ()=>setMobileMenuOpen(false),
                                                    className: "flex-1 rounded-full bg-[#141414] py-2 text-center text-xs font-medium text-[#FAF8F5]",
                                                    children: "My Profile"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                    lineNumber: 339,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>{
                                                        clearProfile();
                                                        setMobileMenuOpen(false);
                                                    },
                                                    className: "rounded-full border border-red-200 px-4 py-2 text-xs font-medium text-red-600",
                                                    children: "Logout"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                                    lineNumber: 346,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                            lineNumber: 338,
                                            columnNumber: 17
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/auth",
                                            onClick: ()=>setMobileMenuOpen(false),
                                            className: "w-full rounded-full bg-[#B89758] py-2 text-center text-xs font-semibold text-white",
                                            children: "Sign In / Register"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                            lineNumber: 358,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 336,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 333,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                "aria-label": "Mobile menu",
                                className: "space-y-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/",
                                        onClick: ()=>setMobileMenuOpen(false),
                                        className: `block rounded-xl px-3.5 py-2.5 text-sm font-medium ${pathname === "/" ? "bg-white text-[#B89758]" : "text-[#141414] hover:bg-white/70"}`,
                                        children: "Home"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 371,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "px-3.5 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B89758]",
                                        children: "Collections"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 383,
                                        columnNumber: 13
                                    }, this),
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["categories"].map((c)=>{
                                        const active = pathname === `/collection/${c.slug}`;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: `/collection/${c.slug}`,
                                            onClick: ()=>setMobileMenuOpen(false),
                                            className: `block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${active ? "bg-white font-semibold text-[#B89758]" : "text-[#141414]/85 hover:bg-white/70"}`,
                                            children: c.label
                                        }, c.slug, false, {
                                            fileName: "[project]/src/components/layout/Navbar.tsx",
                                            lineNumber: 389,
                                            columnNumber: 17
                                        }, this);
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "px-3.5 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B89758]",
                                        children: "Account & Care"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 404,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/profile",
                                        onClick: ()=>setMobileMenuOpen(false),
                                        className: "block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#141414]/85 hover:bg-white/70",
                                        children: "My Profile"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 407,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/profile?tab=orders",
                                        onClick: ()=>setMobileMenuOpen(false),
                                        className: "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#141414]/85 hover:bg-white/70",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "My Orders"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                                lineNumber: 419,
                                                columnNumber: 15
                                            }, this),
                                            orders.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rounded-full bg-[#B89758]/15 px-2 py-0.5 text-[10px] font-semibold text-[#B89758]",
                                                children: orders.length
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                                lineNumber: 421,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 414,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/wishlist",
                                        onClick: ()=>setMobileMenuOpen(false),
                                        className: "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#141414]/85 hover:bg-white/70",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "My Wishlist"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                                lineNumber: 431,
                                                columnNumber: 15
                                            }, this),
                                            wishlist.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rounded-full bg-[#B89758]/15 px-2 py-0.5 text-[10px] font-semibold text-[#B89758]",
                                                children: wishlist.length
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                                lineNumber: 433,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 426,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/cart",
                                        onClick: ()=>setMobileMenuOpen(false),
                                        className: "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#141414]/85 hover:bg-white/70",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Shopping Bag"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                                lineNumber: 443,
                                                columnNumber: 15
                                            }, this),
                                            cartCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rounded-full bg-[#141414] px-2 py-0.5 text-[10px] font-semibold text-white",
                                                children: cartCount
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                                lineNumber: 445,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 438,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/contact",
                                        onClick: ()=>setMobileMenuOpen(false),
                                        className: "block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#141414]/85 hover:bg-white/70",
                                        children: "Enquiries & Appointments"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.tsx",
                                        lineNumber: 450,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 370,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Navbar.tsx",
                        lineNumber: 328,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.tsx",
                lineNumber: 305,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Navbar.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
_s(Navbar, "gglhI/xYmyHqsyUpPzXijkDqxWQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c = Navbar;
var _c;
__turbopack_context__.k.register(_c, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/layout/NavbarSearch.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>NavbarSearch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/products.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api/services.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api/adapters.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
// src/components/layout/NavbarSearch.tsx
"use client";
;
;
;
;
;
;
;
function NavbarSearch({ autoFocus = false, onNavigate, className = "", dropdownPosition = "bottom" }) {
    _s();
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [remoteResults, setRemoteResults] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NavbarSearch.useEffect": ()=>{
            const onPointerDown = {
                "NavbarSearch.useEffect.onPointerDown": (e)=>{
                    if (containerRef.current && !containerRef.current.contains(e.target)) {
                        setOpen(false);
                    }
                }
            }["NavbarSearch.useEffect.onPointerDown"];
            document.addEventListener("mousedown", onPointerDown);
            return ({
                "NavbarSearch.useEffect": ()=>document.removeEventListener("mousedown", onPointerDown)
            })["NavbarSearch.useEffect"];
        }
    }["NavbarSearch.useEffect"], []);
    // Debounced live backend search (GET /products?q=...) with silent local fallback
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NavbarSearch.useEffect": ()=>{
            const term = query.trim();
            if (term.length < 2) {
                Promise.resolve().then({
                    "NavbarSearch.useEffect": ()=>setRemoteResults(null)
                }["NavbarSearch.useEffect"]);
                return;
            }
            let active = true;
            const timer = setTimeout({
                "NavbarSearch.useEffect.timer": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["productsApi"].list({
                        q: term,
                        limit: 6
                    }).then({
                        "NavbarSearch.useEffect.timer": (res)=>{
                            if (!active) return;
                            const mapped = (res.products || []).map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiProduct"]);
                            setRemoteResults(mapped.length > 0 ? mapped : null);
                        }
                    }["NavbarSearch.useEffect.timer"]).catch({
                        "NavbarSearch.useEffect.timer": ()=>{
                            if (active) setRemoteResults(null);
                        }
                    }["NavbarSearch.useEffect.timer"]);
                }
            }["NavbarSearch.useEffect.timer"], 250);
            return ({
                "NavbarSearch.useEffect": ()=>{
                    active = false;
                    clearTimeout(timer);
                }
            })["NavbarSearch.useEffect"];
        }
    }["NavbarSearch.useEffect"], [
        query
    ]);
    const localResults = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "NavbarSearch.useMemo[localResults]": ()=>{
            const term = query.trim().toLowerCase();
            if (!term) return [];
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["products"].filter({
                "NavbarSearch.useMemo[localResults]": (p)=>p.name.toLowerCase().includes(term) || p.categoryLabel.toLowerCase().includes(term) || p.subtitle.toLowerCase().includes(term) || p.gemstones?.some({
                        "NavbarSearch.useMemo[localResults]": (g)=>g.toLowerCase().includes(term)
                    }["NavbarSearch.useMemo[localResults]"]) || p.variants.some({
                        "NavbarSearch.useMemo[localResults]": (v)=>v.metal.toLowerCase().includes(term) || v.purity.toLowerCase().includes(term)
                    }["NavbarSearch.useMemo[localResults]"])
            }["NavbarSearch.useMemo[localResults]"]).slice(0, 6);
        }
    }["NavbarSearch.useMemo[localResults]"], [
        query
    ]);
    const results = remoteResults ?? localResults;
    const showDropdown = open && query.trim().length > 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: `relative ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex h-9 w-full items-center gap-2 rounded-full border border-[#141414]/15 bg-white/85 px-3.5 transition-colors focus-within:border-[#B89758] focus-within:bg-white",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        width: "15",
                        height: "15",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "1.6",
                        className: "shrink-0 text-[#141414]/50",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "11",
                                cy: "11",
                                r: "7"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                                lineNumber: 104,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "m20 20-3.5-3.5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                                lineNumber: 105,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                        lineNumber: 95,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        ref: inputRef,
                        autoFocus: autoFocus,
                        type: "text",
                        value: query,
                        onFocus: ()=>setOpen(true),
                        onChange: (e)=>{
                            setQuery(e.target.value);
                            setOpen(true);
                        },
                        onKeyDown: (e)=>{
                            if (e.key === "Escape") {
                                setOpen(false);
                                inputRef.current?.blur();
                            }
                        },
                        placeholder: "Search jewellery…",
                        "aria-label": "Search jewellery",
                        className: "w-full min-w-0 bg-transparent text-[13px] text-[#141414] outline-none placeholder:text-[#141414]/45"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this),
                    query && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-label": "Clear search",
                        onClick: ()=>{
                            setQuery("");
                            setRemoteResults(null);
                            inputRef.current?.focus();
                        },
                        className: "shrink-0 text-[#141414]/40 transition-colors hover:text-[#141414]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.8",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M6 6l12 12M18 6 6 18"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                                lineNumber: 139,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                            lineNumber: 138,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                        lineNumber: 128,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this),
            showDropdown && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `absolute right-0 z-50 w-80 max-w-[calc(100vw-2rem)] animate-[fadeIn_150ms_ease-out] overflow-hidden rounded-2xl border border-[#141414]/10 bg-white shadow-xl sm:w-96 ${dropdownPosition === "top" ? "bottom-full left-0 right-0 mb-2.5 w-full max-w-none" : "top-full mt-2.5"}`,
                children: results.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "px-4 py-6 text-center text-xs text-[#141414]/50",
                    children: [
                        "No pieces found for “",
                        query.trim(),
                        "”."
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                    lineNumber: 154,
                    columnNumber: 13
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "max-h-96 divide-y divide-[#141414]/6 overflow-y-auto",
                    children: results.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: `/product/${p.slug}`,
                                onClick: ()=>{
                                    setOpen(false);
                                    setQuery("");
                                    setRemoteResults(null);
                                    onNavigate?.();
                                },
                                className: "flex items-center gap-3 px-3.5 py-2.5 transition-colors hover:bg-[#FAF8F5]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[#efe9df]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                            src: p.images[0],
                                            alt: p.name,
                                            fill: true,
                                            sizes: "48px",
                                            className: "object-cover"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                                            lineNumber: 172,
                                            columnNumber: 23
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                                        lineNumber: 171,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "min-w-0 flex-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "truncate text-sm font-medium text-[#141414]",
                                                children: p.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                                                lineNumber: 181,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "truncate text-[11px] text-[#141414]/50",
                                                children: [
                                                    p.categoryLabel,
                                                    " · ",
                                                    p.subtitle
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                                                lineNumber: 184,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                                        lineNumber: 180,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "shrink-0 text-xs font-semibold text-[#B89758]",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(p.basePrice)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                                        lineNumber: 188,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                                lineNumber: 161,
                                columnNumber: 19
                            }, this)
                        }, p.id, false, {
                            fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                            lineNumber: 160,
                            columnNumber: 17
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                    lineNumber: 158,
                    columnNumber: 13
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/NavbarSearch.tsx",
                lineNumber: 146,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/NavbarSearch.tsx",
        lineNumber: 93,
        columnNumber: 5
    }, this);
}
_s(NavbarSearch, "cocYQiFoWuOb1zKHGoQKBe6uQr4=");
_c = NavbarSearch;
var _c;
__turbopack_context__.k.register(_c, "NavbarSearch");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/layout/TrustBar.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>TrustBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$useStorefrontCms$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api/useStorefrontCms.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
// src/components/layout/TrustBar.tsx
"use client";
;
const DEFAULT_ITEMS = [
    "BIS 916 Hallmarked Gold",
    "100% Certified Diamonds",
    "Lifetime Exchange",
    "Insured Free Shipping"
];
function TrustBar() {
    _s();
    const cms = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$useStorefrontCms$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontCms"])();
    const cmsAnnouncements = cms?.announcements?.filter((i)=>i.isActive !== false && i.title).map((i)=>i.title);
    const items = cmsAnnouncements && cmsAnnouncements.length > 0 ? cmsAnnouncements : DEFAULT_ITEMS;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-[#141414] text-[#FAF8F5]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container-luxury flex h-9 items-center justify-center gap-6 overflow-hidden text-[10px] font-medium uppercase tracking-[0.18em] sm:gap-10 sm:text-[11px]",
            children: items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "whitespace-nowrap opacity-90",
                    children: item
                }, item, false, {
                    fileName: "[project]/src/components/layout/TrustBar.tsx",
                    lineNumber: 25,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/components/layout/TrustBar.tsx",
            lineNumber: 23,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/TrustBar.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_s(TrustBar, "keJp4yJRBYAQYsG2zutrpVR05TU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$useStorefrontCms$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontCms"]
    ];
});
_c = TrustBar;
var _c;
__turbopack_context__.k.register(_c, "TrustBar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/Drawer.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Drawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
// src/components/ui/Drawer.tsx
"use client";
;
;
function Drawer({ open, onClose, side = "right", children, title, widthClassName = "w-full max-w-md" }) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Drawer.useEffect": ()=>{
            if (!open) return;
            const onKey = {
                "Drawer.useEffect.onKey": (e)=>e.key === "Escape" && onClose()
            }["Drawer.useEffect.onKey"];
            document.addEventListener("keydown", onKey);
            document.body.style.overflow = "hidden";
            return ({
                "Drawer.useEffect": ()=>{
                    document.removeEventListener("keydown", onKey);
                    document.body.style.overflow = "";
                }
            })["Drawer.useEffect"];
        }
    }["Drawer.useEffect"], [
        open,
        onClose
    ]);
    if (!open || typeof document === "undefined") return null;
    const sideClass = side === "right" ? "right-0" : "left-0";
    const translate = side === "right" ? "translate-x-full" : "-translate-x-full";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[100]",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": title,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity",
                onClick: onClose
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Drawer.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: `absolute top-0 ${sideClass} flex h-full ${widthClassName} flex-col bg-[#FAF8F5] shadow-2xl transition-transform duration-300 ease-out ${open ? "translate-x-0" : translate}`,
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Drawer.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Drawer.tsx",
        lineNumber: 41,
        columnNumber: 5
    }, this), document.body);
}
_s(Drawer, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = Drawer;
var _c;
__turbopack_context__.k.register(_c, "Drawer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/data/catalogAdditions.ts [app-client] (ecmascript)",((__turbopack_context__) => {


// src/data/catalogAdditions.ts
__turbopack_context__.s([
    "additionalRawProducts",
    ()=>additionalRawProducts
]);
const RATES = {
    "22K Yellow Gold": 6840,
    "18K Yellow Gold": 5620,
    "18K Rose Gold": 5620,
    "950 Platinum": 3450,
    "925 Sterling Silver": 92
};
function slugifyName(name) {
    return name.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
}
function makeHuid(index) {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    let n = (index + 17) * 7919;
    for(let i = 0; i < 6; i++){
        code += chars[n % chars.length];
        n = Math.floor(n / 3) + (i + 5) * 131;
    }
    return `HUID: ${code}`;
}
function purityCode(metal, purity) {
    if (metal === "Yellow Gold") return `${purity}Y`;
    if (metal === "Rose Gold") return `${purity}R`;
    if (metal === "Platinum") return "PT";
    return "SS";
}
function computeApproxLowest(variants) {
    return Math.min(...variants.map(([metal, purity, weight, making])=>{
        const rate = RATES[`${purity} ${metal}`] ?? 0;
        const metalValue = weight * rate;
        const makingCharges = metalValue * making / 100;
        return Math.round((metalValue + makingCharges) * 1.03);
    }));
}
const IMG = {
    ring: [
        "/images/products/solitaire-ring-1.jpg",
        "/images/products/solitaire-ring-2.jpg"
    ],
    ringAlt: [
        "/images/categories/rings.jpg",
        "/images/products/solitaire-ring-2.jpg"
    ],
    choker: [
        "/images/products/kundan-choker-1.jpg",
        "/images/products/kundan-choker-2.jpg",
        "/images/products/kundan-choker-3.jpg"
    ],
    emerald: [
        "/images/products/emerald-necklace-1.jpg",
        "/images/products/emerald-necklace-2.jpg"
    ],
    jhumka: [
        "/images/products/jhumka-1.jpg",
        "/images/products/jhumka-2.jpg",
        "/images/products/jhumka-3.jpg"
    ],
    studs: [
        "/images/products/studs-1.jpg",
        "/images/products/studs-2.jpg"
    ],
    mangalsutra: [
        "/images/products/mangalsutra-1.jpg",
        "/images/products/mangalsutra-2.jpg"
    ],
    mangalsutraCat: [
        "/images/categories/mangalsutra.jpg",
        "/images/products/mangalsutra-2.jpg"
    ],
    bangle: [
        "/images/products/bangle-1.jpg",
        "/images/products/bangle-2.jpg",
        "/images/products/bangle-3.jpg"
    ],
    silver: [
        "/images/products/silver-bracelet-1.jpg",
        "/images/products/silver-bracelet-2.jpg"
    ],
    tennis: [
        "/images/products/tennis-bracelet-1.jpg",
        "/images/products/tennis-bracelet-2.jpg"
    ],
    bridal: [
        "/images/products/bridal-set-1.jpg",
        "/images/products/bridal-set-2.jpg",
        "/images/products/bridal-set-3.jpg"
    ],
    bridalAlt: [
        "/images/categories/bridal.jpg",
        "/images/products/bridal-set-1.jpg",
        "/images/products/bridal-set-3.jpg"
    ]
};
// 80 curated products across all 6 categories (total with original 10 = 90 products, 15 per category).
// Every price band (<15k, 15k-50k, 50k-1.5L, 1.5L-5L, >5L), every metal, and every purity gets >= 15 products.
const seeds = [
    // =========================================================================
    // RINGS (+14 => 15 total)
    // =========================================================================
    {
        name: "Silver Lotus Cocktail Ring",
        subtitle: "925 sterling silver with antique floral relief",
        description: "A sculptural sterling silver lotus ring finished with subtle oxidised detailing for everyday ethnic elegance.",
        category: "rings",
        categoryLabel: "Rings",
        images: IMG.ring,
        variants: [
            [
                "Sterling Silver",
                "925",
                18,
                28
            ]
        ],
        gemstones: [
            "Cubic Zirconia"
        ],
        occasion: [
            "Daily",
            "Casual"
        ],
        rating: 4.6,
        reviewCount: 84,
        isNew: true
    },
    {
        name: "Oxidised Mirror Statement Ring",
        subtitle: "925 sterling silver, handcrafted artisan band",
        description: "An adjustable heirloom-inspired silver ring set with a luminous mirror inlay and beaded border.",
        category: "rings",
        categoryLabel: "Rings",
        images: IMG.ringAlt,
        variants: [
            [
                "Sterling Silver",
                "925",
                22,
                30
            ]
        ],
        occasion: [
            "Festive",
            "Casual"
        ],
        rating: 4.5,
        reviewCount: 61
    },
    {
        name: "Minimalist Platinum Couple Band",
        subtitle: "Platinum 950 comfort-fit brushed band",
        description: "A sleek comfort-fit band milled in solid Platinum 950 with a refined satin finish built for a lifetime of wear.",
        category: "rings",
        categoryLabel: "Rings",
        images: IMG.ring,
        variants: [
            [
                "Platinum",
                "950",
                3.1,
                16
            ],
            [
                "Rose Gold",
                "18K",
                2.8,
                16
            ]
        ],
        occasion: [
            "Daily",
            "Anniversary"
        ],
        rating: 4.8,
        reviewCount: 112
    },
    {
        name: "Classic 18K Stacking Ring",
        subtitle: "18K rose gold delicate beaded band",
        description: "Feather-light milgrain gold band designed to stack seamlessly beside solitaires or shine on its own.",
        category: "rings",
        categoryLabel: "Rings",
        images: IMG.ringAlt,
        variants: [
            [
                "Rose Gold",
                "18K",
                1.8,
                15
            ],
            [
                "Yellow Gold",
                "18K",
                1.9,
                15
            ]
        ],
        occasion: [
            "Daily",
            "Office"
        ],
        rating: 4.7,
        reviewCount: 73,
        isNew: true
    },
    {
        name: "Emerald Cut Solitaire Ring",
        subtitle: "18K yellow gold with emerald-cut diamond",
        description: "Architectural step-cut center diamond cradled in a slender cathedral setting crafted in hallmarked 18K gold.",
        category: "rings",
        categoryLabel: "Rings",
        images: IMG.ring,
        variants: [
            [
                "Yellow Gold",
                "18K",
                3.8,
                18
            ],
            [
                "Rose Gold",
                "18K",
                3.7,
                18
            ],
            [
                "Platinum",
                "950",
                4.6,
                16
            ]
        ],
        compareAtMultiplier: 1.18,
        certifiedDiamonds: true,
        gemstones: [
            "Emerald-Cut Diamond"
        ],
        occasion: [
            "Engagement",
            "Anniversary"
        ],
        rating: 4.9,
        reviewCount: 68,
        isBestSeller: true
    },
    {
        name: "Celestial Pave Eternity Band",
        subtitle: "Platinum 950 full-circle diamond band",
        description: "A gleaming ring of micro-pavé round brilliant diamonds encircling a tapered Platinum 950 silhouette.",
        category: "rings",
        categoryLabel: "Rings",
        images: IMG.ringAlt,
        variants: [
            [
                "Platinum",
                "950",
                5.8,
                17
            ],
            [
                "Rose Gold",
                "18K",
                4.9,
                17
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Pavé Diamonds"
        ],
        occasion: [
            "Anniversary",
            "Engagement"
        ],
        rating: 4.8,
        reviewCount: 54
    },
    {
        name: "Navratna Heritage Signet Ring",
        subtitle: "22K yellow gold with nine auspicious gems",
        description: "Traditional Indian navratna ring crafted in 22K gold, uniting nine hand-selected gemstones in an heirloom bezel.",
        category: "rings",
        categoryLabel: "Rings",
        images: IMG.ring,
        variants: [
            [
                "Yellow Gold",
                "22K",
                5.4,
                14
            ],
            [
                "Rose Gold",
                "18K",
                4.8,
                15
            ]
        ],
        gemstones: [
            "Ruby",
            "Emerald",
            "Pearl",
            "Coral"
        ],
        occasion: [
            "Festive",
            "Daily"
        ],
        rating: 4.7,
        reviewCount: 95
    },
    {
        name: "Marquise Floral Diamond Ring",
        subtitle: "18K rose gold cluster bloom ring",
        description: "Marquise-cut IGI-certified diamonds arranged in a delicate lotus cluster over blush 18K rose gold.",
        category: "rings",
        categoryLabel: "Rings",
        images: IMG.ringAlt,
        variants: [
            [
                "Rose Gold",
                "18K",
                8.8,
                19
            ],
            [
                "Yellow Gold",
                "18K",
                9.1,
                19
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Marquise Diamonds"
        ],
        occasion: [
            "Party",
            "Anniversary"
        ],
        rating: 4.8,
        reviewCount: 47
    },
    {
        name: "Royal Kundan Bridal Ring",
        subtitle: "22K yellow gold oversized polki cocktail ring",
        description: "An opulent statement ring featuring hand-set uncut polki diamonds bordered with miniature kundan petals.",
        category: "rings",
        categoryLabel: "Rings",
        images: IMG.ring,
        variants: [
            [
                "Yellow Gold",
                "22K",
                12.6,
                15
            ],
            [
                "Rose Gold",
                "18K",
                11.4,
                14
            ]
        ],
        gemstones: [
            "Polki",
            "Uncut Kundan"
        ],
        occasion: [
            "Wedding",
            "Festive"
        ],
        rating: 4.9,
        reviewCount: 38,
        isBridal: true
    },
    {
        name: "Sapphire Halo Platinum Ring",
        subtitle: "Platinum 950 with Ceylon blue sapphire",
        description: "A velvety royal blue sapphire framed by sparkling round diamonds on a sculpted Platinum 950 gallery.",
        category: "rings",
        categoryLabel: "Rings",
        images: IMG.ringAlt,
        variants: [
            [
                "Platinum",
                "950",
                16.5,
                18
            ],
            [
                "Yellow Gold",
                "18K",
                14.2,
                18
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Blue Sapphire",
            "Diamonds"
        ],
        occasion: [
            "Engagement",
            "Party"
        ],
        rating: 4.9,
        reviewCount: 42
    },
    {
        name: "Maharani Polki Cocktail Ring",
        subtitle: "22K gold antique jadau statement ring",
        description: "Crafted by master Jaipur artisans using traditional jadau foil setting and fine enamel reverse detailing.",
        category: "rings",
        categoryLabel: "Rings",
        images: IMG.ring,
        variants: [
            [
                "Yellow Gold",
                "22K",
                26.0,
                15
            ],
            [
                "Rose Gold",
                "18K",
                23.5,
                14
            ]
        ],
        compareAtMultiplier: 1.15,
        gemstones: [
            "Polki",
            "Meenakari"
        ],
        occasion: [
            "Wedding",
            "Party"
        ],
        rating: 4.8,
        reviewCount: 29,
        isBridal: true
    },
    {
        name: "Imperial Three-Stone Diamond Ring",
        subtitle: "18K rose gold with 1.8ct diamond trio",
        description: "Symbolizing past, present, and future, this luminous trilogy ring unites three matched IGI-certified diamonds.",
        category: "rings",
        categoryLabel: "Rings",
        images: IMG.ringAlt,
        variants: [
            [
                "Rose Gold",
                "18K",
                32.0,
                18
            ],
            [
                "Platinum",
                "950",
                35.0,
                17
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "1.8ct Diamonds"
        ],
        occasion: [
            "Engagement",
            "Anniversary"
        ],
        rating: 5.0,
        reviewCount: 24
    },
    {
        name: "Nizam Heirloom Emerald Ring",
        subtitle: "22K yellow gold with carved Zambian emerald",
        description: "A museum-worthy cocktail ring crowned by a vivid Zambian emerald encircled in antique rose-cut diamonds.",
        category: "rings",
        categoryLabel: "Rings",
        images: IMG.ring,
        variants: [
            [
                "Yellow Gold",
                "22K",
                68.0,
                16
            ],
            [
                "Rose Gold",
                "18K",
                62.0,
                15
            ]
        ],
        compareAtMultiplier: 1.14,
        certifiedDiamonds: true,
        gemstones: [
            "Zambian Emerald",
            "Rose-Cut Diamonds"
        ],
        occasion: [
            "Wedding",
            "Party"
        ],
        rating: 5.0,
        reviewCount: 16,
        isBridal: true
    },
    {
        name: "Sovereign Solitaire Vault Ring",
        subtitle: "18K yellow gold with 3ct heirloom solitaire",
        description: "Our signature collector-grade solitaire ring featuring an extraordinary center diamond set in hand-forged gold.",
        category: "rings",
        categoryLabel: "Rings",
        images: IMG.ringAlt,
        variants: [
            [
                "Yellow Gold",
                "18K",
                82.0,
                17
            ],
            [
                "Platinum",
                "950",
                90.0,
                16
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "3ct Solitaire Diamond"
        ],
        occasion: [
            "Engagement",
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 11
    },
    // =========================================================================
    // NECKLACES (+13 => 15 total)
    // =========================================================================
    {
        name: "Silver Coin Hasli Pendant",
        subtitle: "925 sterling silver tribal coin necklace",
        description: "A charming handcrafted sterling silver hasli pendant strung on a delicate box chain for effortless bohemian elegance.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: IMG.choker,
        variants: [
            [
                "Sterling Silver",
                "925",
                45,
                30
            ]
        ],
        occasion: [
            "Daily",
            "Casual"
        ],
        rating: 4.5,
        reviewCount: 129
    },
    {
        name: "Oxidised Temple Coin Necklace",
        subtitle: "925 sterling silver antique finish",
        description: "Traditional South Indian coin necklace rendered in oxidised 925 silver with articulated links that drape gracefully.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: IMG.emerald,
        variants: [
            [
                "Sterling Silver",
                "925",
                72,
                28
            ]
        ],
        occasion: [
            "Festive",
            "Casual"
        ],
        rating: 4.6,
        reviewCount: 98,
        isNew: true
    },
    {
        name: "Petite Pearl & Silver Chain",
        subtitle: "925 sterling silver with freshwater pearl",
        description: "A luminous single freshwater pearl suspended from a fine rhodium-finished sterling silver chain.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: IMG.choker,
        variants: [
            [
                "Sterling Silver",
                "925",
                28,
                25
            ]
        ],
        gemstones: [
            "Freshwater Pearl"
        ],
        occasion: [
            "Office",
            "Daily"
        ],
        rating: 4.7,
        reviewCount: 142
    },
    {
        name: "Delicate Infinity Gold Pendant",
        subtitle: "18K rose gold everyday pendant necklace",
        description: "An understated infinity motif crafted in polished 18K rose gold with a whisper-fine cable chain.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: IMG.emerald,
        variants: [
            [
                "Rose Gold",
                "18K",
                4.2,
                16
            ],
            [
                "Yellow Gold",
                "18K",
                4.4,
                16
            ]
        ],
        occasion: [
            "Daily",
            "Office"
        ],
        rating: 4.8,
        reviewCount: 83
    },
    {
        name: "Silver Bridal Choker Haar",
        subtitle: "925 sterling silver heavy heirloom collar",
        description: "A dramatic oxidised sterling silver collar richly embellished with intricate floral repoussé artistry.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: IMG.choker,
        variants: [
            [
                "Sterling Silver",
                "925",
                165,
                32
            ]
        ],
        occasion: [
            "Festive",
            "Party"
        ],
        rating: 4.6,
        reviewCount: 44
    },
    {
        name: "Platinum Solitaire Drop Chain",
        subtitle: "Platinum 950 with bezel diamond drop",
        description: "A refined Platinum 950 chain anchored by a floating bezel-set diamond engineered for perpetual sparkle.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: IMG.emerald,
        variants: [
            [
                "Platinum",
                "950",
                16.0,
                18
            ],
            [
                "Rose Gold",
                "18K",
                12.2,
                18
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Solitaire Diamond"
        ],
        occasion: [
            "Office",
            "Anniversary"
        ],
        rating: 4.8,
        reviewCount: 51
    },
    {
        name: "Ruby Lotus 22K Chain Necklace",
        subtitle: "22K yellow gold with carved ruby drop",
        description: "A graceful temple-inspired lotus necklace highlighted by a deep Burmese-hue ruby and micro pearl clusters.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: IMG.choker,
        variants: [
            [
                "Yellow Gold",
                "22K",
                13.5,
                14
            ],
            [
                "Rose Gold",
                "18K",
                12.0,
                13
            ]
        ],
        gemstones: [
            "Ruby",
            "Pearls"
        ],
        occasion: [
            "Festive",
            "Wedding"
        ],
        rating: 4.8,
        reviewCount: 67
    },
    {
        name: "Kasu Mala Heritage Necklace",
        subtitle: "22K yellow gold overlapping Lakshmi coins",
        description: "An iconic South Indian kasu mala handcrafted from overlapping gold coins for luminous movement and timeless grace.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: IMG.choker,
        variants: [
            [
                "Yellow Gold",
                "22K",
                32.0,
                13
            ],
            [
                "Rose Gold",
                "18K",
                29.0,
                12
            ]
        ],
        compareAtMultiplier: 1.12,
        occasion: [
            "Wedding",
            "Festive"
        ],
        rating: 4.9,
        reviewCount: 89,
        isBestSeller: true
    },
    {
        name: "Meenakari Polki Collar Necklace",
        subtitle: "22K gold with emerald enamel reverse",
        description: "Richly enamelled Jaipur collar necklace set with sparkling uncut polki and suspended emerald bead drops.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: IMG.emerald,
        variants: [
            [
                "Yellow Gold",
                "22K",
                46.0,
                15
            ],
            [
                "Rose Gold",
                "18K",
                42.0,
                14
            ]
        ],
        gemstones: [
            "Polki",
            "Emerald Beads",
            "Meenakari"
        ],
        occasion: [
            "Wedding",
            "Festive"
        ],
        rating: 4.9,
        reviewCount: 58,
        isBridal: true
    },
    {
        name: "Platinum Diamond Riviera Necklace",
        subtitle: "Platinum 950 graduated diamond tennis line",
        description: "A breathtaking continuous collar of graduated round brilliant diamonds articulated for fluid drape on Platinum 950.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: IMG.emerald,
        variants: [
            [
                "Platinum",
                "950",
                62.0,
                18
            ],
            [
                "Rose Gold",
                "18K",
                54.0,
                18
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Graduated Diamonds"
        ],
        occasion: [
            "Party",
            "Wedding"
        ],
        rating: 4.9,
        reviewCount: 33
    },
    {
        name: "Royal Rani Haar Gold Necklace",
        subtitle: "22K yellow gold multi-strand heirloom haar",
        description: "A stately layered rani haar with intricate kundan stations and emerald drops handcrafted over 180 artisan hours.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: IMG.choker,
        variants: [
            [
                "Yellow Gold",
                "22K",
                86.0,
                15
            ],
            [
                "Rose Gold",
                "18K",
                78.0,
                14
            ]
        ],
        compareAtMultiplier: 1.15,
        gemstones: [
            "Kundan",
            "Emerald",
            "Pearls"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 41,
        isBridal: true
    },
    {
        name: "Maharani Diamond Bib Necklace",
        subtitle: "18K yellow gold with cascading polki tiers",
        description: "Dramatic heirloom bib necklace uniting uncut polki diamonds with shimmering teardrop emerald fringe.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: IMG.emerald,
        variants: [
            [
                "Yellow Gold",
                "18K",
                98.0,
                17
            ],
            [
                "Rose Gold",
                "18K",
                94.0,
                17
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Polki Diamonds",
            "Emeralds"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 22,
        isBridal: true
    },
    {
        name: "Heritage Guttapusalu Gold Haar",
        subtitle: "22K yellow gold cascading pearl fringe",
        description: "Traditional coastal Andhra masterpiece draped in layered bunches of Basra-style pearls over sculpted 22K gold.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: IMG.choker,
        variants: [
            [
                "Yellow Gold",
                "22K",
                112.0,
                16
            ],
            [
                "Yellow Gold",
                "18K",
                104.0,
                15
            ]
        ],
        gemstones: [
            "Freshwater Pearls",
            "Ruby"
        ],
        occasion: [
            "Wedding",
            "Festive"
        ],
        rating: 4.9,
        reviewCount: 19
    },
    // =========================================================================
    // EARRINGS (+13 => 15 total)
    // =========================================================================
    {
        name: "Silver Ghungroo Jhumka Earrings",
        subtitle: "925 sterling silver with tiny dancing bells",
        description: "Playful oxidised sterling silver jhumkas finished with dainty musical ghungroo drops for effortless festive flair.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: IMG.jhumka,
        variants: [
            [
                "Sterling Silver",
                "925",
                34,
                30
            ]
        ],
        occasion: [
            "Festive",
            "Casual"
        ],
        rating: 4.6,
        reviewCount: 176,
        isBestSeller: true
    },
    {
        name: "Silver Minimalist Pearl Drops",
        subtitle: "925 sterling silver with teardrop pearls",
        description: "Feather-light everyday drop earrings pairing rhodium-plated sterling silver hooks with lustrous cultured pearls.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: IMG.studs,
        variants: [
            [
                "Sterling Silver",
                "925",
                16,
                28
            ]
        ],
        gemstones: [
            "Cultured Pearls"
        ],
        occasion: [
            "Office",
            "Daily"
        ],
        rating: 4.7,
        reviewCount: 132
    },
    {
        name: "Tribal Oxidised Chandbali Hoops",
        subtitle: "925 sterling silver crescent motifs",
        description: "Bold crescent chandbalis hand-engraved with traditional Kutch filigree textures in antique 925 silver.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: IMG.jhumka,
        variants: [
            [
                "Sterling Silver",
                "925",
                46,
                32
            ]
        ],
        occasion: [
            "Festive",
            "Party"
        ],
        rating: 4.5,
        reviewCount: 87
    },
    {
        name: "Classic 18K Gold Huggie Hoops",
        subtitle: "18K rose gold sleek hinged hoops",
        description: "Polished everyday huggie hoops crafted in solid 18K gold with seamless click-lock closures.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: IMG.studs,
        variants: [
            [
                "Rose Gold",
                "18K",
                4.1,
                15
            ],
            [
                "Yellow Gold",
                "18K",
                4.3,
                15
            ]
        ],
        occasion: [
            "Daily",
            "Office"
        ],
        rating: 4.8,
        reviewCount: 91,
        isNew: true
    },
    {
        name: "Platinum Halo Stud Earrings",
        subtitle: "Platinum 950 with pavé diamond halos",
        description: "Luminous round center stones wrapped in delicate micro-pavé diamond halos over solid Platinum 950 posts.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: IMG.studs,
        variants: [
            [
                "Platinum",
                "950",
                6.2,
                18
            ],
            [
                "Rose Gold",
                "18K",
                5.2,
                18
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Pavé Diamonds"
        ],
        occasion: [
            "Party",
            "Anniversary"
        ],
        rating: 4.9,
        reviewCount: 64
    },
    {
        name: "Antique Peacock Jhumka Drops",
        subtitle: "22K yellow gold miniature peacock bells",
        description: "Delicate daily-festive jhumkas carved with miniature twin peacocks and fine ruby accents in 22K gold.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: IMG.jhumka,
        variants: [
            [
                "Yellow Gold",
                "22K",
                5.5,
                14
            ],
            [
                "Rose Gold",
                "18K",
                4.9,
                14
            ]
        ],
        gemstones: [
            "Ruby"
        ],
        occasion: [
            "Festive",
            "Daily"
        ],
        rating: 4.7,
        reviewCount: 78
    },
    {
        name: "Emerald Kundan Chandbali Earrings",
        subtitle: "22K yellow gold crescent drop earrings",
        description: "Graceful crescent chandbalis set with uncut kundan petals and finished with swaying Zambian emerald bead drops.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: IMG.jhumka,
        variants: [
            [
                "Yellow Gold",
                "22K",
                12.8,
                15
            ],
            [
                "Rose Gold",
                "18K",
                11.5,
                14
            ]
        ],
        gemstones: [
            "Kundan",
            "Emerald"
        ],
        occasion: [
            "Wedding",
            "Festive"
        ],
        rating: 4.8,
        reviewCount: 109,
        isBestSeller: true
    },
    {
        name: "Platinum Teardrop Chandelier Earrings",
        subtitle: "Platinum 950 with pear diamond drops",
        description: "Sleek cascading chandeliers crafted in Platinum 950 with articulated pear-cut diamonds that catch every light.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: IMG.studs,
        variants: [
            [
                "Platinum",
                "950",
                22.0,
                17
            ],
            [
                "Rose Gold",
                "18K",
                19.0,
                18
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Pear Diamonds"
        ],
        occasion: [
            "Party",
            "Wedding"
        ],
        rating: 4.9,
        reviewCount: 37
    },
    {
        name: "Nakshatra Bridal Jhumka Pair",
        subtitle: "22K gold layered temple domes with pearls",
        description: "Statement double-tier temple jhumkas crowned with antique gold floral studs and cascading pearl fringe.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: IMG.jhumka,
        variants: [
            [
                "Yellow Gold",
                "22K",
                28.5,
                14
            ],
            [
                "Rose Gold",
                "18K",
                25.0,
                13
            ]
        ],
        compareAtMultiplier: 1.12,
        gemstones: [
            "Freshwater Pearls",
            "Ruby"
        ],
        occasion: [
            "Wedding",
            "Festive"
        ],
        rating: 4.9,
        reviewCount: 62,
        isBridal: true
    },
    {
        name: "Jaipur Polki Chandelier Earrings",
        subtitle: "22K gold uncut polki with meenakari back",
        description: "Heirloom chandelier earrings illuminated by flat-cut polki diamonds and hand-painted enamel reverses.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: IMG.jhumka,
        variants: [
            [
                "Yellow Gold",
                "22K",
                36.0,
                15
            ],
            [
                "Rose Gold",
                "18K",
                32.0,
                14
            ]
        ],
        gemstones: [
            "Polki",
            "Meenakari"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 4.9,
        reviewCount: 45,
        isBridal: true
    },
    {
        name: "Royal Diamond Cascading Drops",
        subtitle: "18K rose gold couture bridal earrings",
        description: "Red-carpet-worthy diamond drops suspending twin shimmering marquise medallions from 18K rose gold studs.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: IMG.studs,
        variants: [
            [
                "Rose Gold",
                "18K",
                78.0,
                18
            ],
            [
                "Platinum",
                "950",
                86.0,
                17
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Marquise Diamonds"
        ],
        occasion: [
            "Wedding",
            "Party"
        ],
        rating: 5.0,
        reviewCount: 18
    },
    {
        name: "Maharani Kanphool Bridal Earrings",
        subtitle: "22K gold full-ear heritage kundan drops",
        description: "Regal Rajasthani kanphool earrings with detachable pearl ear-chains crafted in richly textured 22K yellow gold.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: IMG.jhumka,
        variants: [
            [
                "Yellow Gold",
                "22K",
                84.0,
                15
            ],
            [
                "Rose Gold",
                "18K",
                78.0,
                14
            ]
        ],
        gemstones: [
            "Kundan",
            "Pearls"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 23,
        isBridal: true
    },
    {
        name: "Imperial Emerald Bridal Jhumkas",
        subtitle: "22K yellow gold with carved emerald bells",
        description: "Collector-grade heirloom jhumkas hand-set with deep Zambian emeralds and luminous rose-cut diamonds.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: IMG.jhumka,
        variants: [
            [
                "Yellow Gold",
                "22K",
                94.0,
                16
            ],
            [
                "Yellow Gold",
                "18K",
                88.0,
                15
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Zambian Emerald",
            "Rose-Cut Diamonds"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 14,
        isBridal: true
    },
    // =========================================================================
    // BANGLES & BRACELETS (+12 => 15 total)
    // =========================================================================
    {
        name: "Silver Twist Minimalist Bangle",
        subtitle: "925 sterling silver polished sleek cuff",
        description: "A gracefully twisted solid sterling silver open cuff made for everyday stacking alongside watches and gold kadas.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: IMG.silver,
        variants: [
            [
                "Sterling Silver",
                "925",
                26,
                26
            ]
        ],
        occasion: [
            "Daily",
            "Office"
        ],
        rating: 4.6,
        reviewCount: 164
    },
    {
        name: "Jaipur Silver Floral Kada",
        subtitle: "925 sterling silver wide carved cuff",
        description: "An artisan-hammered sterling silver kada embossed with heritage lotus vine patterns and aged patina finish.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: IMG.silver,
        variants: [
            [
                "Sterling Silver",
                "925",
                64,
                30
            ]
        ],
        occasion: [
            "Festive",
            "Casual"
        ],
        rating: 4.7,
        reviewCount: 112,
        isNew: true
    },
    {
        name: "Antique Silver Ghungroo Bracelet",
        subtitle: "925 sterling silver charm chain bracelet",
        description: "Hand-strung sterling silver links finished with delicate ghungroo beads for subtle musical movement.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: IMG.silver,
        variants: [
            [
                "Sterling Silver",
                "925",
                42,
                30
            ]
        ],
        occasion: [
            "Casual",
            "Festive"
        ],
        rating: 4.5,
        reviewCount: 93
    },
    {
        name: "Dainty Gold Evil-Eye Bracelet",
        subtitle: "18K rose gold delicate chain bracelet",
        description: "A refined everyday bracelet crafted in 18K gold featuring a tiny enameled protective charm.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: IMG.tennis,
        variants: [
            [
                "Rose Gold",
                "18K",
                4.6,
                16
            ],
            [
                "Yellow Gold",
                "18K",
                4.8,
                16
            ]
        ],
        occasion: [
            "Daily",
            "Office"
        ],
        rating: 4.8,
        reviewCount: 147
    },
    {
        name: "Silver Bridal Payal Kada Set",
        subtitle: "925 sterling silver pair of sculpted kadas",
        description: "A substantial pair of oxidised sterling silver heirloom kadas adorned with traditional screw clasps.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: IMG.silver,
        variants: [
            [
                "Sterling Silver",
                "925",
                175,
                32
            ]
        ],
        occasion: [
            "Festive",
            "Wedding"
        ],
        rating: 4.6,
        reviewCount: 38
    },
    {
        name: "Platinum Sleek Bar Bracelet",
        subtitle: "Platinum 950 modern hinged oval cuff",
        description: "Architectural minimalism crafted in solid Platinum 950 with a mirror-polished surface and concealed clasp.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: IMG.tennis,
        variants: [
            [
                "Platinum",
                "950",
                17.5,
                16
            ],
            [
                "Rose Gold",
                "18K",
                14.0,
                16
            ]
        ],
        occasion: [
            "Office",
            "Party"
        ],
        rating: 4.8,
        reviewCount: 41
    },
    {
        name: "Ruby Filigree Single Kada",
        subtitle: "22K yellow gold openable temple kada",
        description: "A finely detailed 22K gold kada accented with pigeon-blood rubies and traditional granulation work.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: IMG.bangle,
        variants: [
            [
                "Yellow Gold",
                "22K",
                15.2,
                14
            ],
            [
                "Rose Gold",
                "18K",
                13.8,
                13
            ]
        ],
        gemstones: [
            "Ruby"
        ],
        occasion: [
            "Festive",
            "Wedding"
        ],
        rating: 4.8,
        reviewCount: 74
    },
    {
        name: "Emerald Pavé Bangle Cuff",
        subtitle: "18K yellow gold with Zambian emerald tips",
        description: "Open diamond-dusted bangle cuff tipped with pear-shaped Zambian emeralds for effortless cocktail glamour.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: IMG.bangle,
        variants: [
            [
                "Yellow Gold",
                "18K",
                30.0,
                18
            ],
            [
                "Rose Gold",
                "18K",
                28.5,
                18
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Zambian Emerald",
            "Diamonds"
        ],
        occasion: [
            "Party",
            "Anniversary"
        ],
        rating: 4.9,
        reviewCount: 53
    },
    {
        name: "Kundan Polki Bridal Kada Pair",
        subtitle: "22K yellow gold heirloom hinged kadas",
        description: "Matched pair of regal bridal kadas embedded with uncut polki stones and delicate emerald borders.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: IMG.bangle,
        variants: [
            [
                "Yellow Gold",
                "22K",
                48.0,
                14
            ],
            [
                "Rose Gold",
                "18K",
                43.0,
                13
            ]
        ],
        compareAtMultiplier: 1.14,
        gemstones: [
            "Kundan",
            "Polki",
            "Emerald"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 4.9,
        reviewCount: 68,
        isBridal: true
    },
    {
        name: "Platinum Heritage Tennis Cuff",
        subtitle: "Platinum 950 with 2.5ct continuous diamonds",
        description: "A dazzling row of matched round brilliant diamonds set seamlessly into a rigid Platinum 950 gallery.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: IMG.tennis,
        variants: [
            [
                "Platinum",
                "950",
                66.0,
                18
            ],
            [
                "Rose Gold",
                "18K",
                58.0,
                18
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "2.5ct Diamonds"
        ],
        occasion: [
            "Wedding",
            "Party"
        ],
        rating: 5.0,
        reviewCount: 27
    },
    {
        name: "Royal Temple Chooda Bangle Set",
        subtitle: "22K yellow gold set of four carved bangles",
        description: "A sumptuous bridal set of four sculpted 22K gold bangles uniting peacock motifs with fine antique granulation.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: IMG.bangle,
        variants: [
            [
                "Yellow Gold",
                "22K",
                84.0,
                14
            ],
            [
                "Rose Gold",
                "18K",
                78.0,
                13
            ]
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 31,
        isBridal: true
    },
    {
        name: "Maharani Diamond Kada Suite",
        subtitle: "18K rose gold wide bridal diamond pair",
        description: "Pair of wide lattice-work kadas encrusted with over 4ct of IGI-certified diamonds for luminous bridal sparkle.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: IMG.bangle,
        variants: [
            [
                "Rose Gold",
                "18K",
                96.0,
                18
            ],
            [
                "Yellow Gold",
                "18K",
                98.0,
                18
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "4ct Diamonds"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 15,
        isBridal: true
    },
    // =========================================================================
    // MANGALSUTRAS (+14 => 15 total)
    // =========================================================================
    {
        name: "Silver Modern Bar Mangalsutra",
        subtitle: "925 sterling silver with black onyx beads",
        description: "A minimalist contemporary mangalsutra rendered in rhodium-finished 925 silver with sleek black bead accents.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: IMG.mangalsutraCat,
        variants: [
            [
                "Sterling Silver",
                "925",
                22,
                28
            ]
        ],
        occasion: [
            "Daily",
            "Office"
        ],
        rating: 4.5,
        reviewCount: 104,
        isNew: true
    },
    {
        name: "Silver Vati Everyday Mangalsutra",
        subtitle: "925 sterling silver twin cup pendant",
        description: "Traditional twin vati silhouette reimagined in lightweight oxidised sterling silver with fine black beads.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: IMG.mangalsutra,
        variants: [
            [
                "Sterling Silver",
                "925",
                38,
                30
            ]
        ],
        occasion: [
            "Daily",
            "Casual"
        ],
        rating: 4.6,
        reviewCount: 72
    },
    {
        name: "Platinum Solitaire Dot Mangalsutra",
        subtitle: "Platinum 950 minimalist daily chain",
        description: "An understated everyday mangalsutra combining black spinel beads with a single gleaming Platinum 950 diamond charm.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: IMG.mangalsutraCat,
        variants: [
            [
                "Platinum",
                "950",
                3.2,
                17
            ],
            [
                "Rose Gold",
                "18K",
                2.9,
                17
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Diamond"
        ],
        occasion: [
            "Office",
            "Daily"
        ],
        rating: 4.8,
        reviewCount: 86
    },
    {
        name: "Rose Gold Heart Charm Mangalsutra",
        subtitle: "18K rose gold delicate short chain",
        description: "A romantic contemporary mangalsutra designed to sit gracefully at the collarbone for daily modern wear.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: IMG.mangalsutra,
        variants: [
            [
                "Rose Gold",
                "18K",
                4.3,
                16
            ],
            [
                "Yellow Gold",
                "18K",
                4.5,
                16
            ]
        ],
        occasion: [
            "Daily",
            "Office"
        ],
        rating: 4.8,
        reviewCount: 118,
        isBestSeller: true
    },
    {
        name: "Diamond Bar 18K Mangalsutra",
        subtitle: "18K yellow gold pavé horizontal bar",
        description: "A sleek bar of seven sparkling certified diamonds framed between twin strands of fine black beads.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: IMG.mangalsutraCat,
        variants: [
            [
                "Yellow Gold",
                "18K",
                6.2,
                18
            ],
            [
                "Rose Gold",
                "18K",
                6.0,
                18
            ],
            [
                "Platinum",
                "950",
                7.1,
                17
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Pavé Diamonds"
        ],
        occasion: [
            "Office",
            "Anniversary"
        ],
        rating: 4.9,
        reviewCount: 94,
        isBestSeller: true
    },
    {
        name: "Classic Maharashtrian Vati Chain",
        subtitle: "22K yellow gold twin dome mangalsutra",
        description: "Authentic handcrafted twin vati cups finished in matte antique 22K gold along a double-strand black bead chain.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: IMG.mangalsutraCat,
        variants: [
            [
                "Yellow Gold",
                "22K",
                5.2,
                14
            ],
            [
                "Rose Gold",
                "18K",
                4.7,
                14
            ]
        ],
        occasion: [
            "Daily",
            "Wedding"
        ],
        rating: 4.7,
        reviewCount: 136
    },
    {
        name: "Peacock Solitaire Mangalsutra",
        subtitle: "22K yellow gold ornate filigree pendant",
        description: "Sculpted twin peacock pendant dotted with a sparkling center diamond on an articulated black bead chain.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: IMG.mangalsutra,
        variants: [
            [
                "Yellow Gold",
                "22K",
                14.5,
                15
            ],
            [
                "Rose Gold",
                "18K",
                13.0,
                14
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Diamond"
        ],
        occasion: [
            "Festive",
            "Wedding"
        ],
        rating: 4.8,
        reviewCount: 63
    },
    {
        name: "Platinum Double-Drop Mangalsutra",
        subtitle: "Platinum 950 with twin bezel diamonds",
        description: "Modern heirloom silhouette balancing cool Platinum 950 geometry with traditional auspicious black beads.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: IMG.mangalsutraCat,
        variants: [
            [
                "Platinum",
                "950",
                20.5,
                17
            ],
            [
                "Rose Gold",
                "18K",
                17.5,
                17
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Diamonds"
        ],
        occasion: [
            "Office",
            "Anniversary"
        ],
        rating: 4.8,
        reviewCount: 41
    },
    {
        name: "Antique Lotus Long Mangalsutra",
        subtitle: "22K yellow gold 26-inch festive chain",
        description: "Full-length traditional mangalsutra finished with a richly carved lotus goddess centerpiece and ruby bud drop.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: IMG.mangalsutra,
        variants: [
            [
                "Yellow Gold",
                "22K",
                26.5,
                14
            ],
            [
                "Rose Gold",
                "18K",
                24.0,
                13
            ]
        ],
        gemstones: [
            "Ruby",
            "Diamond"
        ],
        occasion: [
            "Wedding",
            "Festive"
        ],
        rating: 4.9,
        reviewCount: 59,
        isBridal: true
    },
    {
        name: "South Sea Pearl Mangalsutra",
        subtitle: "18K yellow gold with diamond & pearl drop",
        description: "An elegant fusion mangalsutra pairing black onyx beads with a luminous South Sea pearl and diamond collar.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: IMG.mangalsutraCat,
        variants: [
            [
                "Yellow Gold",
                "18K",
                34.0,
                17
            ],
            [
                "Rose Gold",
                "18K",
                32.5,
                17
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "South Sea Pearl",
            "Diamonds"
        ],
        occasion: [
            "Anniversary",
            "Wedding"
        ],
        rating: 4.9,
        reviewCount: 37
    },
    {
        name: "Royal Kundan Bridal Mangalsutra",
        subtitle: "22K gold kundan pendant with pearl drops",
        description: "Grand wedding-day mangalsutra showcasing an elaborate uncut kundan medallion along rich triple-strand beads.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: IMG.mangalsutra,
        variants: [
            [
                "Yellow Gold",
                "22K",
                54.0,
                15
            ],
            [
                "Rose Gold",
                "18K",
                49.0,
                14
            ]
        ],
        compareAtMultiplier: 1.12,
        gemstones: [
            "Kundan",
            "Pearls"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 28,
        isBridal: true
    },
    {
        name: "Diamond Halo Tanmaniya Suite",
        subtitle: "18K rose gold heirloom diamond pendant",
        description: "Couture tanmaniya mangalsutra crowned with a bold floral diamond medallion suspended from gold-capped beads.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: IMG.mangalsutraCat,
        variants: [
            [
                "Rose Gold",
                "18K",
                80.0,
                18
            ],
            [
                "Yellow Gold",
                "18K",
                82.0,
                18
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "1.5ct Diamonds"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 19,
        isBridal: true
    },
    {
        name: "Heritage Kasu Bead Mangalsutra",
        subtitle: "22K yellow gold coin-framed bridal chain",
        description: "Hand-strung alternating 22K gold coins and black beads converging at an ornate temple Lakshmi medallion.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: IMG.mangalsutra,
        variants: [
            [
                "Yellow Gold",
                "22K",
                86.0,
                14
            ],
            [
                "Yellow Gold",
                "18K",
                80.0,
                14
            ]
        ],
        gemstones: [
            "Ruby",
            "Emerald"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 4.9,
        reviewCount: 21,
        isBridal: true
    },
    {
        name: "Platinum Imperial Mangalsutra",
        subtitle: "Platinum 950 with cascading diamond tassel",
        description: "A rare collector mangalsutra crafted entirely in solid Platinum 950 with articulated diamond drop tassels.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: IMG.mangalsutraCat,
        variants: [
            [
                "Platinum",
                "950",
                128.0,
                17
            ],
            [
                "Rose Gold",
                "18K",
                112.0,
                17
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "2ct Diamonds"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 9
    },
    // =========================================================================
    // BRIDAL SETS (+14 => 15 total)
    // =========================================================================
    {
        name: "Silver Boho Bridal Choker Set",
        subtitle: "925 sterling silver necklace & jhumkas",
        description: "An artisanal oxidised sterling silver bridal trio designed for sangeet, mehendi, and destination celebrations.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: IMG.bridalAlt,
        variants: [
            [
                "Sterling Silver",
                "925",
                95,
                32
            ]
        ],
        occasion: [
            "Festive",
            "Wedding"
        ],
        rating: 4.6,
        reviewCount: 64,
        isNew: true
    },
    {
        name: "Silver Mehendi Maang Tikka Set",
        subtitle: "925 sterling silver choker, earrings & tikka",
        description: "Hand-carved floral silver ensemble paired with matching bell jhumkas and a dainty pearl-edged maang tikka.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: IMG.bridal,
        variants: [
            [
                "Sterling Silver",
                "925",
                108,
                30
            ]
        ],
        gemstones: [
            "Freshwater Pearls"
        ],
        occasion: [
            "Festive",
            "Wedding"
        ],
        rating: 4.7,
        reviewCount: 52
    },
    {
        name: "Silver Kundan Fusion Bridal Set",
        subtitle: "925 sterling silver with antique gold wash",
        description: "Luminous festive bridal ensemble in pure sterling silver crafted with intricate heritage paisley detailing.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: IMG.bridalAlt,
        variants: [
            [
                "Sterling Silver",
                "925",
                82,
                28
            ]
        ],
        occasion: [
            "Festive",
            "Party"
        ],
        rating: 4.5,
        reviewCount: 41
    },
    {
        name: "Silver Royal Coin Ensemble",
        subtitle: "925 sterling silver layered bridal haar set",
        description: "Inspired by vintage heirloom coin jewellery, this bold 925 silver set pairs effortlessly with rich silk sarees.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: IMG.bridal,
        variants: [
            [
                "Sterling Silver",
                "925",
                190,
                32
            ]
        ],
        occasion: [
            "Festive",
            "Wedding"
        ],
        rating: 4.7,
        reviewCount: 33
    },
    {
        name: "Platinum Reception Demi-Set",
        subtitle: "Platinum 950 pendant chain & stud earrings",
        description: "A sleek contemporary reception set pairing a graduated diamond pendant with matching Platinum 950 studs.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: IMG.bridalAlt,
        variants: [
            [
                "Platinum",
                "950",
                9.6,
                17
            ],
            [
                "Rose Gold",
                "18K",
                8.2,
                17
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Diamonds"
        ],
        occasion: [
            "Wedding",
            "Party"
        ],
        rating: 4.8,
        reviewCount: 28
    },
    {
        name: "Rose Gold Cocktail Bridal Set",
        subtitle: "18K rose gold delicate necklace & drops",
        description: "An ethereal minimalist ensemble tailored for modern brides seeking understated warmth and sparkle.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: IMG.bridal,
        variants: [
            [
                "Rose Gold",
                "18K",
                6.8,
                17
            ],
            [
                "Yellow Gold",
                "18K",
                7.0,
                17
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Pavé Diamonds"
        ],
        occasion: [
            "Wedding",
            "Anniversary"
        ],
        rating: 4.8,
        reviewCount: 36
    },
    {
        name: "Mehendi Gold Floral Duo Set",
        subtitle: "22K yellow gold light necklace & earrings",
        description: "A joyful, feather-light 22K gold bridal set adorned with dainty pearl drops crafted for daytime wedding rituals.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: IMG.bridalAlt,
        variants: [
            [
                "Yellow Gold",
                "22K",
                16.5,
                14
            ],
            [
                "Rose Gold",
                "18K",
                15.0,
                13
            ]
        ],
        gemstones: [
            "Freshwater Pearls"
        ],
        occasion: [
            "Wedding",
            "Festive"
        ],
        rating: 4.8,
        reviewCount: 49
    },
    {
        name: "Platinum Diamond Reception Suite",
        subtitle: "Platinum 950 collar & chandelier drops",
        description: "Refined evening bridal suite combining crisp geometric diamond links across a collar necklace and drop earrings.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: IMG.bridal,
        variants: [
            [
                "Platinum",
                "950",
                26.0,
                18
            ],
            [
                "Rose Gold",
                "18K",
                22.5,
                18
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Diamonds"
        ],
        occasion: [
            "Wedding",
            "Party"
        ],
        rating: 4.9,
        reviewCount: 24
    },
    {
        name: "Pearl & Kundan Choker Suite",
        subtitle: "22K gold bridal choker, jhumkas & tikka",
        description: "Soft ivory pearl strings frame an intricate kundan centerpiece, paired with matching bridal jhumkas and maang tikka.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: IMG.bridalAlt,
        variants: [
            [
                "Yellow Gold",
                "22K",
                52.0,
                14
            ],
            [
                "Rose Gold",
                "18K",
                48.0,
                13
            ]
        ],
        compareAtMultiplier: 1.15,
        gemstones: [
            "Kundan",
            "Freshwater Pearls"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 4.9,
        reviewCount: 61,
        isBridal: true
    },
    {
        name: "Temple South Indian Bridal Set",
        subtitle: "22K gold haram, choker & Lakshmi jhumkas",
        description: "A complete traditional Muhurtham ensemble handcrafted with deep antique temple relief and ruby cabochons.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: IMG.bridal,
        variants: [
            [
                "Yellow Gold",
                "22K",
                86.0,
                14
            ],
            [
                "Yellow Gold",
                "18K",
                80.0,
                13
            ]
        ],
        gemstones: [
            "Ruby",
            "Emerald"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 47,
        isBridal: true
    },
    {
        name: "Jaipur Heritage Polki Suite",
        subtitle: "22K gold complete bridal ensemble",
        description: "Showstopping Rajasthani bridal suite with layered polki collar, statement chandbalis, passa, and maang tikka.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: IMG.bridalAlt,
        variants: [
            [
                "Yellow Gold",
                "22K",
                98.0,
                16
            ],
            [
                "Rose Gold",
                "18K",
                90.0,
                15
            ]
        ],
        compareAtMultiplier: 1.18,
        certifiedDiamonds: true,
        gemstones: [
            "Polki",
            "Emerald",
            "Meenakari"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 39,
        isBridal: true
    },
    {
        name: "Nizam Emerald Royal Bridal Set",
        subtitle: "22K yellow gold emerald & kundan trousseau",
        description: "A regal seven-piece bridal trousseau highlighted by vivid green Zambian emerald drops and hand-foiled kundan.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: IMG.bridal,
        variants: [
            [
                "Yellow Gold",
                "22K",
                118.0,
                16
            ],
            [
                "Rose Gold",
                "18K",
                108.0,
                15
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "Zambian Emerald",
            "Kundan",
            "Pearls"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 27,
        isBridal: true
    },
    {
        name: "Maharani Diamond Trousseau Set",
        subtitle: "18K rose gold full bridal diamond suite",
        description: "Over 8ct of IGI-certified diamonds woven into a supple collar, cascading earrings, bracelet, and maang tikka.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: IMG.bridalAlt,
        variants: [
            [
                "Rose Gold",
                "18K",
                110.0,
                18
            ],
            [
                "Platinum",
                "950",
                132.0,
                17
            ]
        ],
        certifiedDiamonds: true,
        gemstones: [
            "8ct Diamonds"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 14,
        isBridal: true
    },
    {
        name: "Sovereign Heritage Bridal Vault",
        subtitle: "22K yellow gold collector heirloom suite",
        description: "Our grandest bespoke bridal ensemble: choker, rani haar, matha patti, nose ring, and statement jhumkas in 22K gold.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: IMG.bridal,
        variants: [
            [
                "Yellow Gold",
                "22K",
                148.0,
                16
            ],
            [
                "Yellow Gold",
                "18K",
                138.0,
                15
            ]
        ],
        compareAtMultiplier: 1.15,
        certifiedDiamonds: true,
        gemstones: [
            "Polki",
            "Kundan",
            "Emeralds",
            "Pearls"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 12,
        isBridal: true
    }
];
const additionalRawProducts = seeds.map((s, idx)=>{
    const num = idx + 11; // starts at p-011 after the original 10 products
    const id = `p-${String(num).padStart(3, "0")}`;
    const slug = slugifyName(s.name);
    const variants = s.variants.map(([metal, purity, weight, making], vi)=>{
        const suffix = String.fromCharCode(97 + vi);
        const skuPrefix = slug.split("-").slice(0, 3).map((w)=>w[0]?.toUpperCase() ?? "").join("");
        return {
            id: `v-${String(num).padStart(3, "0")}-${suffix}`,
            metal,
            purity,
            netWeightGrams: weight,
            ratePerGram: RATES[`${purity} ${metal}`] ?? 0,
            makingChargePercent: making,
            sku: `${skuPrefix}-${num}-${purityCode(metal, purity)}-${Math.round(weight * 10)}`,
            inStock: true
        };
    });
    const approxLow = computeApproxLowest(s.variants);
    return {
        id,
        slug,
        name: s.name,
        subtitle: s.subtitle,
        description: s.description,
        category: s.category,
        categoryLabel: s.categoryLabel,
        images: s.images,
        compareAtPrice: s.compareAtMultiplier ? Math.round(approxLow * s.compareAtMultiplier / 100) * 100 : undefined,
        variants,
        bisHallmark: makeHuid(num),
        certifiedDiamonds: s.certifiedDiamonds,
        gemstones: s.gemstones,
        occasion: s.occasion,
        rating: s.rating,
        reviewCount: s.reviewCount,
        isBestSeller: s.isBestSeller,
        isBridal: s.isBridal,
        isNew: s.isNew,
        tags: s.tags
    };
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/data/extraCategories.ts [app-client] (ecmascript)",((__turbopack_context__) => {


// src/data/extraCategories.ts
__turbopack_context__.s([
    "extraCategories",
    ()=>extraCategories,
    "extraRawProducts",
    ()=>extraRawProducts
]);
const RATES = {
    "22K Yellow Gold": 6840,
    "18K Yellow Gold": 5620,
    "18K Rose Gold": 5620,
    "950 Platinum": 3450,
    "925 Sterling Silver": 92
};
function slugifyName(name) {
    return name.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
}
function makeHuid(index) {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    let n = (index + 97) * 6551;
    for(let i = 0; i < 6; i++){
        code += chars[n % chars.length];
        n = Math.floor(n / 3) + (i + 7) * 149;
    }
    return `HUID: ${code}`;
}
function purityCode(metal, purity) {
    if (metal === "Yellow Gold") return `${purity}Y`;
    if (metal === "Rose Gold") return `${purity}R`;
    if (metal === "Platinum") return "PT";
    return "SS";
}
function buildCategoryProducts(category, categoryLabel, startNum, imagesPool, names, subtitlePool, occasionPool, gemstonePool) {
    // 15 balanced variant templates spanning <15k, 15k-50k, 50k-1.5L, 1.5L-5L, and >5L
    const variantTiers = [
        [
            [
                "Sterling Silver",
                "925",
                24,
                28
            ]
        ],
        [
            [
                "Sterling Silver",
                "925",
                48,
                30
            ]
        ],
        [
            [
                "Sterling Silver",
                "925",
                82,
                30
            ]
        ],
        [
            [
                "Platinum",
                "950",
                2.8,
                17
            ],
            [
                "Rose Gold",
                "18K",
                2.4,
                17
            ]
        ],
        [
            [
                "Rose Gold",
                "18K",
                3.2,
                16
            ],
            [
                "Yellow Gold",
                "18K",
                3.4,
                16
            ]
        ],
        [
            [
                "Platinum",
                "950",
                5.8,
                17
            ],
            [
                "Rose Gold",
                "18K",
                5.0,
                17
            ]
        ],
        [
            [
                "Yellow Gold",
                "22K",
                4.8,
                14
            ],
            [
                "Rose Gold",
                "18K",
                4.4,
                14
            ]
        ],
        [
            [
                "Yellow Gold",
                "18K",
                9.6,
                18
            ],
            [
                "Rose Gold",
                "18K",
                9.2,
                18
            ]
        ],
        [
            [
                "Yellow Gold",
                "22K",
                12.5,
                14
            ],
            [
                "Rose Gold",
                "18K",
                11.4,
                14
            ]
        ],
        [
            [
                "Platinum",
                "950",
                24.0,
                17
            ],
            [
                "Rose Gold",
                "18K",
                21.0,
                17
            ]
        ],
        [
            [
                "Yellow Gold",
                "22K",
                28.0,
                14
            ],
            [
                "Rose Gold",
                "18K",
                25.0,
                14
            ]
        ],
        [
            [
                "Yellow Gold",
                "22K",
                44.0,
                15
            ],
            [
                "Rose Gold",
                "18K",
                40.0,
                14
            ]
        ],
        [
            [
                "Yellow Gold",
                "18K",
                62.0,
                17
            ],
            [
                "Platinum",
                "950",
                68.0,
                17
            ]
        ],
        [
            [
                "Yellow Gold",
                "22K",
                86.0,
                15
            ],
            [
                "Rose Gold",
                "18K",
                80.0,
                14
            ]
        ],
        [
            [
                "Yellow Gold",
                "22K",
                104.0,
                16
            ],
            [
                "Yellow Gold",
                "18K",
                96.0,
                15
            ]
        ]
    ];
    return names.map((name, i)=>{
        const num = startNum + i;
        const id = `p-${String(num).padStart(3, "0")}`;
        const slug = slugifyName(name);
        const specs = variantTiers[i % variantTiers.length];
        const variants = specs.map(([metal, purity, weight, making], vi)=>{
            const suffix = String.fromCharCode(97 + vi);
            const skuPrefix = slug.split("-").slice(0, 3).map((w)=>w[0]?.toUpperCase() ?? "").join("");
            return {
                id: `v-${String(num).padStart(3, "0")}-${suffix}`,
                metal,
                purity,
                netWeightGrams: weight,
                ratePerGram: RATES[`${purity} ${metal}`] ?? 0,
                makingChargePercent: making,
                sku: `${skuPrefix}-${num}-${purityCode(metal, purity)}-${Math.round(weight * 10)}`,
                inStock: true
            };
        });
        const lowest = Math.min(...specs.map(([metal, purity, weight, making])=>{
            const rate = RATES[`${purity} ${metal}`] ?? 0;
            const metalValue = weight * rate;
            return Math.round((metalValue + metalValue * making / 100) * 1.03);
        }));
        const hasDiamonds = specs.some(([m])=>m === "Platinum" || m === "Rose Gold");
        return {
            id,
            slug,
            name,
            subtitle: subtitlePool[i % subtitlePool.length],
            description: `Handcrafted ${name.toLowerCase()} from Aurelia's ${categoryLabel.toLowerCase()} archive, finished with BIS-hallmarked purity, fine artisan detailing, and transparent live pricing.`,
            category,
            categoryLabel,
            images: imagesPool[i % imagesPool.length],
            compareAtPrice: i % 4 === 0 ? Math.round(lowest * 1.14 / 100) * 100 : undefined,
            variants,
            bisHallmark: makeHuid(num),
            certifiedDiamonds: hasDiamonds,
            gemstones: gemstonePool[i % gemstonePool.length],
            occasion: [
                occasionPool[i % occasionPool.length],
                occasionPool[(i + 2) % occasionPool.length]
            ],
            rating: Number((4.5 + i * 3 % 6 * 0.1).toFixed(1)),
            reviewCount: 18 + (i * 19 + num) % 140,
            isNew: i % 5 === 0,
            isBestSeller: i === 4 || i === 8,
            isBridal: category === "maang-tikka" || i >= 12
        };
    });
}
const extraCategories = [
    {
        slug: "pendants",
        label: "Pendants",
        blurb: "Solitaire drops, lockets & daily charms",
        image: "/images/products/emerald-necklace-1.jpg"
    },
    {
        slug: "chains",
        label: "Chains",
        blurb: "Sleek 22K gold & everyday box chains",
        image: "/images/products/tennis-bracelet-2.jpg"
    },
    {
        slug: "anklets",
        label: "Anklets & Payals",
        blurb: "Silver ghungroo & bridal gold payals",
        image: "/images/products/silver-bracelet-1.jpg"
    },
    {
        slug: "nose-pins",
        label: "Nose Pins",
        blurb: "Diamond studs & traditional naths",
        image: "/images/products/solitaire-ring-2.jpg"
    },
    {
        slug: "maang-tikka",
        label: "Maang Tikkas",
        blurb: "Kundan tikkas, matha pattis & passas",
        image: "/images/products/bridal-set-3.jpg"
    },
    {
        slug: "mens-jewellery",
        label: "Men's Jewellery",
        blurb: "Kadas, signet rings & heritage chains",
        image: "/images/products/bangle-3.jpg"
    }
];
const extraRawProducts = [
    ...buildCategoryProducts("pendants", "Pendants", 91, [
        [
            "/images/products/emerald-necklace-1.jpg",
            "/images/products/emerald-necklace-2.jpg"
        ],
        [
            "/images/products/mangalsutra-2.jpg",
            "/images/products/emerald-necklace-1.jpg"
        ]
    ], [
        "Silver Lotus Drop Pendant",
        "Oxidised Evil-Eye Charm Pendant",
        "Pearl Teardrop Silver Pendant",
        "Platinum Solitaire Bezel Pendant",
        "Rose Gold Heart Locket Pendant",
        "Diamond Halo Oval Pendant",
        "Lakshmi Coin 22K Pendant",
        "Ruby Floral Gold Pendant",
        "Emerald Pear Drop Pendant",
        "Platinum Infinity Diamond Pendant",
        "Peacock Kundan Medallion Pendant",
        "Antique Temple Coin Pendant",
        "Marquise Diamond Star Pendant",
        "Nizam Emerald Statement Pendant",
        "Royal Polki Heirloom Pendant"
    ], [
        "Hand-set pendant for effortless layering",
        "Hallmarked purity with diamond accent",
        "Everyday fine pendant with smooth bail"
    ], [
        "Daily",
        "Office",
        "Festive",
        "Anniversary",
        "Party"
    ], [
        [
            "Emerald",
            "Diamonds"
        ],
        [
            "Freshwater Pearl"
        ],
        [
            "Diamond"
        ],
        [
            "Ruby"
        ]
    ]),
    ...buildCategoryProducts("chains", "Chains", 106, [
        [
            "/images/products/tennis-bracelet-2.jpg",
            "/images/products/tennis-bracelet-1.jpg"
        ],
        [
            "/images/categories/mangalsutra.jpg",
            "/images/products/tennis-bracelet-2.jpg"
        ]
    ], [
        "Silver Minimalist Snake Chain",
        "Silver Oxidised Curb Link Chain",
        "Sterling Box Weave Everyday Chain",
        "Platinum Slim Cable Link Chain",
        "Rose Gold Whisper Paperclip Chain",
        "Platinum Diamond-Cut Rope Chain",
        "22K Gold Traditional Mugappu Chain",
        "18K Gold Layered Herringbone Chain",
        "Antique Gold Ball Station Chain",
        "Platinum Satin Box Chain",
        "22K Heritage Franco Link Chain",
        "Heavy Gold Venetian Box Chain",
        "Diamond Station Riviera Chain",
        "Royal 22K Thali Gold Chain",
        "Imperial Gold Mariner Link Chain"
    ], [
        "Fluidly articulated links for daily wear",
        "Mirror-polished clasp with hallmark tag",
        "Classic silhouette built for pendants"
    ], [
        "Daily",
        "Office",
        "Festive",
        "Casual",
        "Wedding"
    ], [
        [],
        [
            "Diamond Accents"
        ],
        [
            "Minimalist Metal"
        ],
        []
    ]),
    ...buildCategoryProducts("anklets", "Anklets & Payals", 121, [
        [
            "/images/products/silver-bracelet-1.jpg",
            "/images/products/silver-bracelet-2.jpg"
        ],
        [
            "/images/products/bangle-2.jpg",
            "/images/products/silver-bracelet-1.jpg"
        ]
    ], [
        "Silver Delicate Ghungroo Payal",
        "Oxidised Banjara Silver Anklet",
        "Silver Pearl Drop Bridal Payal",
        "Platinum Minimalist Charm Anklet",
        "Rose Gold Infinity Bead Anklet",
        "Platinum Link Station Anklet",
        "22K Gold Dainty Ghungroo Payal",
        "18K Gold Floral Charm Anklet",
        "Antique Nakshi Gold Payal Pair",
        "Platinum Sleek Tennis Anklet",
        "Rajasthani Kundan Gold Payal",
        "Heavy Temple Bridal Payal Pair",
        "Diamond Line Couture Anklet",
        "Royal Meenakari Gold Payal Pair",
        "Maharani Heirloom Bridal Payal"
    ], [
        "Flexible clasp with soft musical ghungroos",
        "Crafted for all-day festive comfort",
        "Sold as a matched left-right pair"
    ], [
        "Festive",
        "Wedding",
        "Daily",
        "Casual",
        "Party"
    ], [
        [
            "Silver Beads"
        ],
        [
            "Freshwater Pearls"
        ],
        [
            "Ruby"
        ],
        [
            "Diamonds"
        ]
    ]),
    ...buildCategoryProducts("nose-pins", "Nose Pins", 136, [
        [
            "/images/products/solitaire-ring-2.jpg",
            "/images/products/studs-2.jpg"
        ],
        [
            "/images/products/studs-2.jpg",
            "/images/products/solitaire-ring-2.jpg"
        ]
    ], [
        "Silver Floral Bali Nose Ring",
        "Oxidised Tribal Clip-On Nath",
        "Silver Pearl Stud Nose Pin",
        "Platinum Tiny Solitaire Nose Pin",
        "Rose Gold Screw-Back Diamond Pin",
        "Platinum Marquise Leaf Nose Pin",
        "22K Gold Classic Floral Pin",
        "18K Gold Emerald Accent Pin",
        "Maharashtrian Pearl Brahmani Nath",
        "Platinum Halo Sparkle Nose Stud",
        "Kundan Bridal Pearl Chain Nath",
        "Antique Gold Peacock Bridal Nath",
        "Couture Diamond Cluster Nath",
        "Royal Jaipur Polki Bridal Nath",
        "Sovereign Heirloom Bridal Nath"
    ], [
        "Feather-light comfort-fit post & closure",
        "Certified sparkle in minimalist silhouette",
        "Traditional screw-back bridal styling"
    ], [
        "Daily",
        "Wedding",
        "Festive",
        "Office",
        "Party"
    ], [
        [
            "Diamond"
        ],
        [
            "Freshwater Pearl"
        ],
        [
            "Emerald"
        ],
        [
            "Kundan"
        ]
    ]),
    ...buildCategoryProducts("maang-tikka", "Maang Tikkas", 151, [
        [
            "/images/products/bridal-set-3.jpg",
            "/images/products/kundan-choker-2.jpg"
        ],
        [
            "/images/products/studs-1.jpg",
            "/images/products/bridal-set-3.jpg"
        ]
    ], [
        "Silver Boho Floral Maang Tikka",
        "Silver Oxidised Coin Tikka",
        "Silver Pearl Crescent Borla",
        "Platinum Minimalist Drop Tikka",
        "Rose Gold Dainty Diamond Tikka",
        "Platinum Floral Halo Tikka",
        "22K Gold Temple Lotus Tikka",
        "18K Gold Emerald Drop Tikka",
        "Rajasthani Pearl Edged Borla",
        "Platinum Bridal Pavé Tikka",
        "Kundan Peacock Bridal Tikka",
        "Hyderabadi Polki Side Passa",
        "Diamond Crescent Bridal Tikka",
        "Royal Matha Patti Bridal Suite",
        "Imperial Polki Heritage Tikka"
    ], [
        "Secure hair-hook chain with pearl edging",
        "Artisan kundan & polki bridal craft",
        "Feather-balanced for long wedding wear"
    ], [
        "Wedding",
        "Festive",
        "Party",
        "Engagement"
    ], [
        [
            "Kundan",
            "Pearls"
        ],
        [
            "Emerald"
        ],
        [
            "Polki"
        ],
        [
            "Diamonds"
        ]
    ]),
    ...buildCategoryProducts("mens-jewellery", "Men's Jewellery", 166, [
        [
            "/images/products/bangle-3.jpg",
            "/images/products/silver-bracelet-1.jpg"
        ],
        [
            "/images/products/solitaire-ring-1.jpg",
            "/images/products/bangle-1.jpg"
        ]
    ], [
        "Men's Silver Oxidised Kada",
        "Men's Sterling Curb Bracelet",
        "Men's Textured Silver Signet Ring",
        "Men's Platinum Brushed Band",
        "Men's 18K Rose Gold Tie Band",
        "Men's Platinum Satin Link Chain",
        "Men's 22K Gold Classic Kada",
        "Men's 18K Diamond Studded Ring",
        "Men's Heritage Gold Signet Ring",
        "Men's Platinum Heavy Box Kada",
        "Men's Royal 22K Lion Kada",
        "Men's Antique Gold Chain Suite",
        "Men's Diamond Channel Band",
        "Men's Maharaja Heavy Gold Kada",
        "Men's Sovereign Gold Link Chain"
    ], [
        "Solid hallmarked profile with satin polish",
        "Architectural comfort-fit men's luxury",
        "Bold heirloom craft built for longevity"
    ], [
        "Daily",
        "Office",
        "Wedding",
        "Festive",
        "Party"
    ], [
        [],
        [
            "Diamond"
        ],
        [
            "Minimalist Metal"
        ],
        [
            "Ruby"
        ]
    ])
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/data/products.ts [app-client] (ecmascript)",((__turbopack_context__) => {


// src/data/products.ts
__turbopack_context__.s([
    "PROMO_CODES",
    ()=>PROMO_CODES,
    "categories",
    ()=>categories,
    "computePriceBreakup",
    ()=>computePriceBreakup,
    "getProductBySlug",
    ()=>getProductBySlug,
    "getProductsByCategory",
    ()=>getProductsByCategory,
    "products",
    ()=>products
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalogAdditions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/catalogAdditions.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$extraCategories$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/extraCategories.ts [app-client] (ecmascript)");
;
;
;
/**
 * Indicative metal rates per gram (INR) — mock data for a frontend prototype.
 * In production these would be fetched from a live rate feed.
 */ const RATES = {
    "22K Yellow Gold": 6840,
    "18K Yellow Gold": 5620,
    "18K Rose Gold": 5620,
    "950 Platinum": 3450,
    "925 Sterling Silver": 92
};
function makeVariant(id, metal, purity, weight, makingPercent, sku, makingFlat) {
    const key = `${purity} ${metal}`;
    return {
        id,
        metal,
        purity,
        netWeightGrams: weight,
        ratePerGram: RATES[key] ?? 0,
        makingChargePercent: makingPercent,
        makingChargeFlat: makingFlat,
        sku,
        inStock: true
    };
}
function computePriceBreakup(variant) {
    const metalValue = variant.netWeightGrams * variant.ratePerGram;
    const makingCharges = variant.makingChargeFlat ?? metalValue * variant.makingChargePercent / 100;
    const taxable = metalValue + makingCharges;
    const gst = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeGst"])(taxable);
    return {
        metalValue: Math.round(metalValue),
        makingCharges: Math.round(makingCharges),
        gst: Math.round(gst),
        finalPrice: Math.round(taxable + gst),
        netWeightGrams: variant.netWeightGrams
    };
}
function lowestPrice(variants) {
    return Math.min(...variants.map((v)=>computePriceBreakup(v).finalPrice));
}
const rawProducts = [
    {
        id: "p-001",
        slug: "kundan-peacock-choker",
        name: "Kundan Peacock Choker",
        subtitle: "22K gold with uncut kundan & pearl drops",
        description: "An heirloom-inspired choker handcrafted in 22K yellow gold, set with uncut kundan stones and finished with freshwater pearl drops. A statement piece for weddings and festive occasions.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: [
            "/images/products/kundan-choker-1.jpg",
            "/images/products/kundan-choker-2.jpg",
            "/images/products/kundan-choker-3.jpg"
        ],
        compareAtPrice: 985000,
        variants: [
            makeVariant("v-001-a", "Yellow Gold", "22K", 42.5, 14, "KPC-22Y-425"),
            makeVariant("v-001-b", "Rose Gold", "18K", 38.0, 12, "KPC-18R-380")
        ],
        bisHallmark: "HUID: 6XK9A2",
        certifiedDiamonds: false,
        gemstones: [
            "Uncut Kundan",
            "Freshwater Pearls"
        ],
        occasion: [
            "Wedding",
            "Festive"
        ],
        rating: 4.9,
        reviewCount: 128,
        isBestSeller: true,
        isBridal: true,
        tags: [
            "Handcrafted",
            "Heirloom"
        ]
    },
    {
        id: "p-002",
        slug: "solitaire-halo-ring",
        name: "Solitaire Halo Ring",
        subtitle: "18K gold with 0.5ct certified diamond",
        description: "A timeless solitaire framed by a delicate halo of pavé diamonds, set in 18K gold. Every diamond is IGI-certified and conflict-free.",
        category: "rings",
        categoryLabel: "Rings",
        images: [
            "/images/products/solitaire-ring-1.jpg",
            "/images/products/solitaire-ring-2.jpg"
        ],
        compareAtPrice: 148000,
        variants: [
            makeVariant("v-002-a", "Yellow Gold", "18K", 3.2, 18, "SHR-18Y-032"),
            makeVariant("v-002-b", "Rose Gold", "18K", 3.1, 18, "SHR-18R-031"),
            makeVariant("v-002-c", "Platinum", "950", 4.0, 16, "SHR-PT-040")
        ],
        bisHallmark: "HUID: 3M7B1C",
        certifiedDiamonds: true,
        gemstones: [
            "0.5ct Solitaire",
            "Pavé Diamonds"
        ],
        occasion: [
            "Engagement",
            "Anniversary"
        ],
        rating: 4.8,
        reviewCount: 94,
        isBestSeller: true
    },
    {
        id: "p-003",
        slug: "temple-jhumka-earrings",
        name: "Temple Jhumka Earrings",
        subtitle: "22K gold with ruby & emerald accents",
        description: "Traditional South Indian temple-style jhumkas in 22K gold, adorned with rubies and emeralds. Feather-light construction for all-day comfort.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: [
            "/images/products/jhumka-1.jpg",
            "/images/products/jhumka-2.jpg",
            "/images/products/jhumka-3.jpg"
        ],
        variants: [
            makeVariant("v-003-a", "Yellow Gold", "22K", 18.4, 15, "TJE-22Y-184"),
            makeVariant("v-003-b", "Rose Gold", "18K", 16.0, 13, "TJE-18R-160")
        ],
        bisHallmark: "HUID: 8Q2D5E",
        gemstones: [
            "Ruby",
            "Emerald"
        ],
        occasion: [
            "Festive",
            "Wedding"
        ],
        rating: 4.7,
        reviewCount: 211,
        isBestSeller: true
    },
    {
        id: "p-004",
        slug: "lakshmi-mangalsutra",
        name: "Lakshmi Mangalsutra",
        subtitle: "22K gold with black beads & diamond pendant",
        description: "A modern mangalsutra featuring a Lakshmi-motif pendant in 22K gold, strung with traditional black beads and accented with a single diamond.",
        category: "mangalsutras",
        categoryLabel: "Mangalsutras",
        images: [
            "/images/products/mangalsutra-1.jpg",
            "/images/products/mangalsutra-2.jpg"
        ],
        variants: [
            makeVariant("v-004-a", "Yellow Gold", "22K", 12.8, 16, "LM-22Y-128"),
            makeVariant("v-004-b", "Rose Gold", "18K", 11.2, 14, "LM-18R-112")
        ],
        bisHallmark: "HUID: 1R6F4G",
        certifiedDiamonds: true,
        gemstones: [
            "Diamond"
        ],
        occasion: [
            "Daily",
            "Wedding"
        ],
        rating: 4.9,
        reviewCount: 76,
        isBridal: true
    },
    {
        id: "p-005",
        slug: "antique-gold-bangle-pair",
        name: "Antique Gold Bangle Pair",
        subtitle: "22K gold, hand-engraved nakshi work",
        description: "A pair of wide 22K gold bangles featuring intricate nakshi engraving inspired by royal Rajasthani motifs. Sold as a pair.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: [
            "/images/products/bangle-1.jpg",
            "/images/products/bangle-2.jpg",
            "/images/products/bangle-3.jpg"
        ],
        variants: [
            makeVariant("v-005-a", "Yellow Gold", "22K", 28.0, 12, "ABP-22Y-280"),
            makeVariant("v-005-b", "Rose Gold", "18K", 25.0, 11, "ABP-18R-250")
        ],
        bisHallmark: "HUID: 5T8H7J",
        occasion: [
            "Festive",
            "Wedding"
        ],
        rating: 4.6,
        reviewCount: 143,
        isBestSeller: true
    },
    {
        id: "p-006",
        slug: "diamond-stud-earrings",
        name: "Diamond Stud Earrings",
        subtitle: "18K gold with 0.3ct certified diamonds",
        description: "Everyday luxury — classic four-prong diamond studs in 18K gold. Each pair features 0.3ct total weight of IGI-certified diamonds.",
        category: "earrings",
        categoryLabel: "Earrings",
        images: [
            "/images/products/studs-1.jpg",
            "/images/products/studs-2.jpg"
        ],
        compareAtPrice: 89000,
        variants: [
            makeVariant("v-006-a", "Yellow Gold", "18K", 2.0, 20, "DSE-18Y-020"),
            makeVariant("v-006-b", "Rose Gold", "18K", 2.0, 20, "DSE-18R-020"),
            makeVariant("v-006-c", "Platinum", "950", 2.6, 18, "DSE-PT-026")
        ],
        bisHallmark: "HUID: 9N3K2L",
        certifiedDiamonds: true,
        gemstones: [
            "0.3ct Diamonds"
        ],
        occasion: [
            "Daily",
            "Office"
        ],
        rating: 4.8,
        reviewCount: 187,
        isBestSeller: true,
        isNew: true
    },
    {
        id: "p-007",
        slug: "royal-bridal-set",
        name: "Royal Bridal Set",
        subtitle: "22K gold necklace, earrings & maang tikka",
        description: "A complete bridal ensemble: statement rani haar, matching jhumkas, and a maang tikka, all crafted in 22K gold with kundan and polki detailing.",
        category: "bridal-sets",
        categoryLabel: "Bridal Sets",
        images: [
            "/images/products/bridal-set-1.jpg",
            "/images/products/bridal-set-2.jpg",
            "/images/products/bridal-set-3.jpg"
        ],
        compareAtPrice: 2450000,
        variants: [
            makeVariant("v-007-a", "Yellow Gold", "22K", 96.0, 16, "RBS-22Y-960"),
            makeVariant("v-007-b", "Rose Gold", "18K", 88.0, 14, "RBS-18R-880")
        ],
        bisHallmark: "HUID: 4V2C9D",
        certifiedDiamonds: true,
        gemstones: [
            "Kundan",
            "Polki",
            "Emeralds"
        ],
        occasion: [
            "Wedding"
        ],
        rating: 5.0,
        reviewCount: 52,
        isBridal: true
    },
    {
        id: "p-008",
        slug: "silver-oxidised-bracelet",
        name: "Oxidised Silver Bracelet",
        subtitle: "925 sterling silver, tribal motif",
        description: "A bold oxidised sterling silver bracelet with tribal-inspired motifs. A versatile everyday piece that pairs effortlessly with both ethnic and modern outfits.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: [
            "/images/products/silver-bracelet-1.jpg",
            "/images/products/silver-bracelet-2.jpg"
        ],
        variants: [
            makeVariant("v-008-a", "Sterling Silver", "925", 38.0, 30, "OSB-925-380")
        ],
        bisHallmark: "HUID: 2Z7M4N",
        occasion: [
            "Daily",
            "Casual"
        ],
        rating: 4.5,
        reviewCount: 320,
        isNew: true
    },
    {
        id: "p-009",
        slug: "emerald-drop-necklace",
        name: "Emerald Drop Necklace",
        subtitle: "18K gold with Zambian emerald & diamonds",
        description: "An elegant drop necklace featuring a faceted Zambian emerald framed by pavé diamonds, suspended from an 18K gold chain.",
        category: "necklaces",
        categoryLabel: "Necklaces",
        images: [
            "/images/products/emerald-necklace-1.jpg",
            "/images/products/emerald-necklace-2.jpg"
        ],
        compareAtPrice: 265000,
        variants: [
            makeVariant("v-009-a", "Yellow Gold", "18K", 6.4, 22, "EDN-18Y-064"),
            makeVariant("v-009-b", "Rose Gold", "18K", 6.2, 22, "EDN-18R-062"),
            makeVariant("v-009-c", "Platinum", "950", 7.0, 20, "EDN-PT-070")
        ],
        bisHallmark: "HUID: 7L1P3Q",
        certifiedDiamonds: true,
        gemstones: [
            "Zambian Emerald",
            "Diamonds"
        ],
        occasion: [
            "Anniversary",
            "Party"
        ],
        rating: 4.8,
        reviewCount: 63
    },
    {
        id: "p-010",
        slug: "rose-gold-tennis-bracelet",
        name: "Rose Gold Tennis Bracelet",
        subtitle: "18K rose gold with 1.2ct diamond line",
        description: "A modern classic — a slim tennis bracelet set with a continuous line of round brilliant diamonds in 18K rose gold.",
        category: "bangles-bracelets",
        categoryLabel: "Bangles & Bracelets",
        images: [
            "/images/products/tennis-bracelet-1.jpg",
            "/images/products/tennis-bracelet-2.jpg"
        ],
        variants: [
            makeVariant("v-010-a", "Rose Gold", "18K", 8.6, 20, "RTB-18R-086"),
            makeVariant("v-010-b", "Platinum", "950", 9.4, 18, "RTB-PT-094")
        ],
        bisHallmark: "HUID: 3C8W5X",
        certifiedDiamonds: true,
        gemstones: [
            "1.2ct Diamonds"
        ],
        occasion: [
            "Party",
            "Anniversary"
        ],
        rating: 4.7,
        reviewCount: 41,
        isNew: true
    }
];
const products = [
    ...rawProducts,
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalogAdditions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["additionalRawProducts"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$extraCategories$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extraRawProducts"]
].map((p)=>({
        ...p,
        basePrice: lowestPrice(p.variants)
    }));
function getProductBySlug(slug) {
    return products.find((p)=>p.slug === slug);
}
function getProductsByCategory(category) {
    return products.filter((p)=>p.category === category);
}
const categories = [
    {
        slug: "rings",
        label: "Rings",
        blurb: "Solitaires, halos & everyday bands",
        image: "/images/categories/rings.jpg"
    },
    {
        slug: "necklaces",
        label: "Necklaces",
        blurb: "Chokers, rani haars & drop necklaces",
        image: "/images/categories/necklaces.jpg"
    },
    {
        slug: "earrings",
        label: "Earrings",
        blurb: "Jhumkas, chandbalis & diamond studs",
        image: "/images/categories/earrings.jpg"
    },
    {
        slug: "bangles-bracelets",
        label: "Bangles & Bracelets",
        blurb: "Nakshi bangles & diamond bracelets",
        image: "/images/categories/bangles.jpg"
    },
    {
        slug: "mangalsutras",
        label: "Mangalsutras",
        blurb: "Modern & traditional mangalsutras",
        image: "/images/categories/mangalsutra.jpg"
    },
    {
        slug: "bridal-sets",
        label: "Bridal Sets",
        blurb: "Complete bridal ensembles",
        image: "/images/categories/bridal.jpg"
    },
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$extraCategories$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extraCategories"]
];
const PROMO_CODES = {
    FESTIVE10: {
        percent: 10,
        label: "Festive 10% off"
    },
    WEDDING15: {
        percent: 15,
        label: "Wedding 15% off"
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/api/adapters.ts [app-client] (ecmascript)",((__turbopack_context__) => {


// src/lib/api/adapters.ts
__turbopack_context__.s([
    "apiMetalToUi",
    ()=>apiMetalToUi,
    "mapApiAddress",
    ()=>mapApiAddress,
    "mapApiCartItems",
    ()=>mapApiCartItems,
    "mapApiCategory",
    ()=>mapApiCategory,
    "mapApiOrder",
    ()=>mapApiOrder,
    "mapApiProduct",
    ()=>mapApiProduct,
    "mapApiWishlistIds",
    ()=>mapApiWishlistIds,
    "uiMetalToApi",
    ()=>uiMetalToApi
]);
function apiMetalToUi(metal) {
    switch(metal){
        case "rose_gold":
            return "Rose Gold";
        case "platinum":
            return "Platinum";
        case "silver":
            return "Sterling Silver";
        case "gold":
        case "white_gold":
        case "mixed":
        default:
            return "Yellow Gold";
    }
}
function uiMetalToApi(metal) {
    const m = metal.toLowerCase();
    if (m.includes("rose")) return "rose_gold";
    if (m.includes("platinum")) return "platinum";
    if (m.includes("silver")) return "silver";
    return "gold";
}
function mapApiAddress(addr) {
    return {
        id: addr._id,
        label: addr.label || "Home",
        recipient: addr.fullName,
        phone: addr.phone,
        line1: addr.line2 ? `${addr.line1}, ${addr.line2}` : addr.line1,
        city: addr.city,
        state: addr.state,
        pincode: addr.postalCode,
        isDefault: addr.isDefault
    };
}
function mapApiCartItems(cart) {
    if (!Array.isArray(cart?.items)) return [];
    return cart.items.map((item)=>{
        const prod = typeof item.product === "object" && item.product ? item.product : null;
        const firstImg = prod?.images?.[0];
        const imageUrl = item.image || (typeof firstImg === "string" ? firstImg : firstImg?.url) || "/images/products/kundan-choker-1.jpg";
        const productId = item.productId || prod?._id || (typeof item.product === "string" ? item.product : "");
        const variantId = item.variantId || item._id || item.id || productId;
        return {
            productId,
            productSlug: item.slug || prod?.slug || "",
            variantId: String(variantId),
            apiItemId: item._id || item.id,
            name: item.name || prod?.name || "Aurelia Piece",
            variantLabel: item.variantLabel || (prod ? `${prod.purity} ${apiMetalToUi(prod.metal)}` : ""),
            image: imageUrl,
            unitPrice: item.unitPrice ?? item.price ?? 0,
            quantity: item.quantity
        };
    });
}
function mapApiWishlistIds(wishlist) {
    const raw = wishlist?.items ?? wishlist?.products ?? [];
    return raw.map((entry)=>{
        if (typeof entry === "string") return entry;
        if ("product" in entry && entry.product) {
            return typeof entry.product === "string" ? entry.product : entry.product._id;
        }
        if ("productId" in entry && entry.productId) return entry.productId;
        return entry._id ?? "";
    }).filter(Boolean);
}
function normalizeOrderStatus(status) {
    const s = (status || "").toLowerCase();
    if (s === "delivered") return "Delivered";
    if (s === "shipped") return "Shipped";
    if (s === "processing") return "Crafting";
    if (s === "cancelled" || s === "failed" || s === "expired") return "Cancelled";
    return "Confirmed";
}
function mapApiOrder(order) {
    const addr = order.shippingAddress;
    const formattedAddr = typeof addr === "string" ? addr : addr ? `${addr.fullName}, ${addr.line1}, ${addr.city}, ${addr.state} – ${addr.postalCode}` : "Confirmed shipping address";
    return {
        id: order.orderNumber || order._id,
        apiId: order._id,
        placedAt: order.createdAt || new Date().toISOString(),
        status: normalizeOrderStatus(order.status),
        items: (order.items || []).map((item, idx)=>{
            const prod = typeof item.product === "object" && item.product ? item.product : null;
            const img = item.image || (typeof prod?.images?.[0] === "string" ? prod.images[0] : prod?.images?.[0]?.url) || "/images/products/kundan-choker-1.jpg";
            return {
                productId: item.productId || prod?._id || `item-${idx}`,
                productSlug: item.slug || prod?.slug || "",
                variantId: item.variantId || `${order._id}-${idx}`,
                name: item.name || prod?.name || "Aurelia Jewellery",
                variantLabel: item.variantLabel || "",
                image: img,
                unitPrice: item.unitPrice ?? item.price ?? 0,
                quantity: item.quantity
            };
        }),
        subtotal: order.subtotal ?? 0,
        discount: order.discount ?? 0,
        total: order.grandTotal ?? order.total ?? 0,
        promoCode: order.couponCode ?? null,
        shippingAddress: formattedAddr,
        trackingNumber: order.tracking?.trackingNumber,
        trackingUrl: order.tracking?.url,
        carrier: order.tracking?.carrier
    };
}
function mapApiCategory(cat) {
    const imageUrl = typeof cat.image === "string" ? cat.image : cat.image?.url || "/images/categories/necklaces.jpg";
    return {
        slug: cat.slug,
        label: cat.name,
        blurb: cat.description || "",
        image: imageUrl
    };
}
function mapApiProduct(p) {
    const catObj = typeof p.category === "object" && p.category ? p.category : null;
    const categorySlug = catObj?.slug || "necklaces";
    const categoryLabel = catObj?.name || "Collection";
    const images = (p.images || []).map((img)=>typeof img === "string" ? img : img?.url || "").filter(Boolean);
    const fallbackImages = images.length > 0 ? images : [
        "/images/products/kundan-choker-1.jpg"
    ];
    const mappedVariants = Array.isArray(p.variants) && p.variants.length > 0 ? p.variants.map((v, idx)=>({
            id: v._id || v.id || `${p._id}-v-${idx}`,
            metal: apiMetalToUi(v.metal || p.metal),
            purity: v.purity || p.purity || "22K",
            netWeightGrams: v.netWeightGrams ?? p.weights?.netWeightGrams ?? 0,
            ratePerGram: 0,
            makingChargePercent: v.makingChargePercent ?? v.makingCharges?.value ?? 0,
            sku: v.sku || p.sku,
            inStock: v.stock !== undefined ? v.stock > 0 : (p.stock ?? 1) > 0
        })) : [
        {
            id: p._id,
            metal: apiMetalToUi(p.metal),
            purity: p.purity || "22K",
            netWeightGrams: p.weights?.netWeightGrams ?? 0,
            ratePerGram: 0,
            makingChargePercent: p.makingCharges?.value ?? 0,
            sku: p.sku,
            inStock: (p.stock ?? 1) > 0
        }
    ];
    const basePrice = Math.round(p.basePrice ?? p.pricing?.finalPrice ?? p.pricing?.total ?? p.price ?? 0);
    const gemstones = (p.stones || []).map((s)=>typeof s === "string" ? s : s?.name || "").filter(Boolean);
    return {
        id: p._id,
        slug: p.slug,
        name: p.name,
        subtitle: p.subtitle || `${p.purity} ${apiMetalToUi(p.metal)}`,
        description: p.description || "",
        category: categorySlug,
        categoryLabel,
        images: fallbackImages,
        basePrice,
        compareAtPrice: p.compareAtPrice,
        variants: mappedVariants,
        bisHallmark: p.bisHallmark || p.hallmark || "BIS 916 Hallmarked",
        certifiedDiamonds: Boolean(gemstones.some((g)=>g.toLowerCase().includes("diamond"))),
        gemstones: gemstones.length > 0 ? gemstones : undefined,
        occasion: p.occasion,
        rating: p.rating ?? 4.8,
        reviewCount: p.reviewCount ?? 0,
        isBestSeller: p.isBestSeller,
        isBridal: p.isBridal,
        isNew: p.isNew
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/api/client.ts [app-client] (ecmascript)",((__turbopack_context__) => {


// src/lib/api/client.ts
__turbopack_context__.s([
    "API_BASE_URL",
    ()=>API_BASE_URL,
    "ApiError",
    ()=>ApiError,
    "apiRequest",
    ()=>apiRequest,
    "getAccessToken",
    ()=>getAccessToken,
    "setAccessToken",
    ()=>setAccessToken
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const API_BASE_URL = (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api/v1").replace(/\/+$/, "");
const TOKEN_STORAGE_KEY = "aurelia.auth.token.v1";
class ApiError extends Error {
    statusCode;
    errors;
    isNetworkError;
    constructor(message, statusCode, errors, isNetworkError = false){
        super(message);
        this.name = "ApiError";
        this.statusCode = statusCode;
        this.errors = errors;
        this.isNetworkError = isNetworkError;
    }
}
function getAccessToken() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        return window.localStorage.getItem(TOKEN_STORAGE_KEY);
    } catch  {
        return null;
    }
}
function setAccessToken(token) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        if (token) window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
        else window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch  {
    // Ignore private-mode storage errors
    }
}
function buildUrl(path, query) {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const url = new URL(`${API_BASE_URL}${normalizedPath}`);
    if (query) {
        for (const [k, v] of Object.entries(query)){
            if (v !== undefined && v !== null && v !== "") {
                url.searchParams.set(k, String(v));
            }
        }
    }
    return url.toString();
}
let refreshPromise = null;
async function silentRefreshToken() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (!refreshPromise) {
        refreshPromise = (async ()=>{
            try {
                const res = await fetch(buildUrl("/auth/refresh"), {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include"
                });
                if (!res.ok) {
                    setAccessToken(null);
                    return null;
                }
                const json = await res.json();
                const newToken = json?.data?.accessToken ?? null;
                if (newToken) setAccessToken(newToken);
                return newToken;
            } catch  {
                return null;
            } finally{
                refreshPromise = null;
            }
        })();
    }
    return refreshPromise;
}
async function apiRequest(path, options = {}) {
    const { body, query, auth = false, skipRefresh = false, headers, ...rest } = options;
    const reqHeaders = new Headers(headers);
    if (!reqHeaders.has("Content-Type")) {
        reqHeaders.set("Content-Type", "application/json");
    }
    const token = getAccessToken();
    if (auth && token) {
        reqHeaders.set("Authorization", `Bearer ${token}`);
    } else if (token && !reqHeaders.has("Authorization")) {
        reqHeaders.set("Authorization", `Bearer ${token}`);
    }
    let response;
    try {
        response = await fetch(buildUrl(path, query), {
            ...rest,
            headers: reqHeaders,
            credentials: "include",
            body: body !== undefined ? JSON.stringify(body) : undefined
        });
    } catch  {
        throw new ApiError("Unable to reach the Aurelia server. Please ensure the backend is running.", 0, undefined, true);
    }
    // Single-flight silent token refresh on 401
    if (response.status === 401 && auth && !skipRefresh && ("TURBOPACK compile-time value", "object") !== "undefined") {
        const freshToken = await silentRefreshToken();
        if (freshToken) {
            return apiRequest(path, {
                ...options,
                skipRefresh: true
            });
        }
    }
    let payload = null;
    try {
        payload = await response.json();
    } catch  {
        payload = null;
    }
    if (!response.ok || payload && payload.success === false) {
        const errPayload = payload;
        throw new ApiError(errPayload?.message || `Request failed with status ${response.status}`, errPayload?.statusCode || response.status, errPayload?.errors);
    }
    return payload.data;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/api/services.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "appointmentsApi",
    ()=>appointmentsApi,
    "authApi",
    ()=>authApi,
    "cartApi",
    ()=>cartApi,
    "categoriesApi",
    ()=>categoriesApi,
    "checkoutApi",
    ()=>checkoutApi,
    "cmsApi",
    ()=>cmsApi,
    "couponsApi",
    ()=>couponsApi,
    "enquiriesApi",
    ()=>enquiriesApi,
    "healthApi",
    ()=>healthApi,
    "ordersApi",
    ()=>ordersApi,
    "paymentsApi",
    ()=>paymentsApi,
    "pricingApi",
    ()=>pricingApi,
    "productsApi",
    ()=>productsApi,
    "ratesApi",
    ()=>ratesApi,
    "reviewsApi",
    ()=>reviewsApi,
    "shippingApi",
    ()=>shippingApi,
    "supportApi",
    ()=>supportApi,
    "usersApi",
    ()=>usersApi,
    "wishlistApi",
    ()=>wishlistApi
]);
// src/lib/api/services.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api/client.ts [app-client] (ecmascript)");
;
const healthApi = {
    check: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/health")
};
const authApi = {
    me: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/auth/me", {
            auth: true
        }),
    register: (body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/auth/register", {
            method: "POST",
            body
        }),
    login: (body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/auth/login", {
            method: "POST",
            body
        }),
    refresh: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/auth/refresh", {
            method: "POST",
            skipRefresh: true
        }),
    logout: (allSessions = false)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/auth/logout", {
            method: "POST",
            body: allSessions ? {
                allSessions: true
            } : {},
            skipRefresh: true
        }),
    forgotPassword: (email)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/auth/forgot-password", {
            method: "POST",
            body: {
                email
            }
        }),
    resetPassword: (body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/auth/reset-password", {
            method: "POST",
            body
        })
};
const usersApi = {
    getMe: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/users/me", {
            auth: true
        }),
    updateMe: (body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/users/me", {
            method: "PATCH",
            body,
            auth: true
        }),
    getAddresses: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/users/me/addresses", {
            auth: true
        }),
    addAddress: (body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/users/me/addresses", {
            method: "POST",
            body,
            auth: true
        }),
    updateAddress: (addressId, body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/users/me/addresses/${addressId}`, {
            method: "PATCH",
            body,
            auth: true
        }),
    deleteAddress: (addressId)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/users/me/addresses/${addressId}`, {
            method: "DELETE",
            auth: true
        })
};
const categoriesApi = {
    list: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/categories/"),
    getByIdOrSlug: (idOrSlug)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/categories/${idOrSlug}`)
};
const productsApi = {
    list: (query)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/products", {
            query: query
        }),
    getBySlug: (slug)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/products/${slug}`),
    getRelated: (slug)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/products/${slug}/related`)
};
const ratesApi = {
    list: (query)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/rates/", {
            query
        }),
    getHistory: (metal, purity)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/rates/${metal}/${encodeURIComponent(purity)}/history`)
};
const pricingApi = {
    getBreakup: (body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/pricing/breakup", {
            method: "POST",
            body
        })
};
const cartApi = {
    get: (gstType = "cgst_sgst")=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/cart", {
            auth: true,
            query: {
                gstType
            }
        }),
    merge: (items)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/cart/merge", {
            method: "POST",
            body: {
                items
            },
            auth: true
        }),
    addItem: (body, gstType = "cgst_sgst")=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/cart/items", {
            method: "POST",
            body,
            auth: true,
            query: {
                gstType
            }
        }),
    updateItem: (itemId, quantity, gstType = "cgst_sgst")=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/cart/items/${itemId}`, {
            method: "PATCH",
            body: {
                quantity
            },
            auth: true,
            query: {
                gstType
            }
        }),
    removeItem: (itemId, gstType = "cgst_sgst")=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/cart/items/${itemId}`, {
            method: "DELETE",
            auth: true,
            query: {
                gstType
            }
        }),
    clear: (gstType = "cgst_sgst")=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/cart/", {
            method: "DELETE",
            auth: true,
            query: {
                gstType
            }
        }),
    applyCoupon: (code, gstType = "cgst_sgst")=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/cart/coupon", {
            method: "POST",
            body: {
                code
            },
            auth: true,
            query: {
                gstType
            }
        }),
    removeCoupon: (gstType = "cgst_sgst")=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/cart/coupon", {
            method: "DELETE",
            auth: true,
            query: {
                gstType
            }
        })
};
const wishlistApi = {
    get: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/wishlist/", {
            auth: true
        }),
    addItem: (productId)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/wishlist/items", {
            method: "POST",
            body: {
                productId
            },
            auth: true
        }),
    removeItem: (productId)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/wishlist/items/${productId}`, {
            method: "DELETE",
            auth: true
        })
};
const couponsApi = {
    listActive: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/coupons/active")
};
const shippingApi = {
    check: (pincode)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/shipping/check", {
            query: {
                pincode
            }
        })
};
const cmsApi = {
    getStorefront: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/cms/storefront"),
    getByType: (type)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/cms/${type}`),
    getBanners: (placement)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/banners", {
            query: {
                placement
            }
        }),
    getReels: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/reels"),
    getStories: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/stories"),
    getOccasions: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/occasions"),
    getSocialLinks: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/cms/social-links")
};
const checkoutApi = {
    getSummary: (body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/checkout/summary", {
            method: "POST",
            body,
            auth: true
        }),
    createOrder: (body, idempotencyKey)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/checkout/orders", {
            method: "POST",
            body,
            auth: true,
            headers: idempotencyKey ? {
                "Idempotency-Key": idempotencyKey
            } : undefined
        })
};
const paymentsApi = {
    verify: (body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/payments/verify", {
            method: "POST",
            body,
            auth: true
        }),
    failure: (body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/payments/failure", {
            method: "POST",
            body,
            auth: true
        })
};
const ordersApi = {
    list: (query)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/orders/", {
            auth: true,
            query
        }),
    getById: (id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/orders/${id}`, {
            auth: true
        }),
    getTracking: (id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/orders/${id}/tracking`, {
            auth: true
        }),
    getInvoice: (id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/orders/${id}/invoice`, {
            auth: true
        }),
    cancel: (id, reason)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/orders/${id}/cancel`, {
            method: "POST",
            body: reason ? {
                reason
            } : {},
            auth: true
        }),
    requestReturn: (id, reason)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/orders/${id}/return`, {
            method: "POST",
            body: {
                reason
            },
            auth: true
        }),
    requestExchange: (id, reason)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/orders/${id}/exchange`, {
            method: "POST",
            body: {
                reason
            },
            auth: true
        })
};
const reviewsApi = {
    listByProduct: (productId, query)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/reviews/product/${productId}`, {
            query
        }),
    create: (body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/reviews", {
            method: "POST",
            body,
            auth: true
        }),
    update: (id, body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/reviews/${id}`, {
            method: "PATCH",
            body,
            auth: true
        }),
    remove: (id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/reviews/${id}`, {
            method: "DELETE",
            auth: true
        })
};
const appointmentsApi = {
    create: (body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/appointments", {
            method: "POST",
            body,
            auth: true
        }),
    list: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/appointments", {
            auth: true
        }),
    cancel: (id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/appointments/${id}/cancel`, {
            method: "POST",
            auth: true
        })
};
const enquiriesApi = {
    create: (body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/enquiries", {
            method: "POST",
            body
        }),
    track: (ticketNumber, email)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/enquiries/track/${encodeURIComponent(ticketNumber)}`, {
            query: {
                email
            }
        })
};
const supportApi = {
    create: (body)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/support", {
            method: "POST",
            body,
            auth: true
        }),
    list: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])("/support", {
            auth: true
        }),
    getById: (id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(`/support/${id}`, {
            auth: true
        })
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/api/useStorefrontCms.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useStorefrontCms",
    ()=>useStorefrontCms
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api/services.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
// src/lib/api/useStorefrontCms.ts
"use client";
;
;
let cachedCms = null;
let inflightCms = null;
function fetchStorefrontCmsOnce() {
    if (cachedCms) return Promise.resolve(cachedCms);
    if (!inflightCms) {
        inflightCms = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cmsApi"].getStorefront().then((data)=>{
            cachedCms = data;
            return data;
        }).catch(()=>null).finally(()=>{
            inflightCms = null;
        });
    }
    return inflightCms;
}
function useStorefrontCms() {
    _s();
    const [cms, setCms] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(cachedCms);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useStorefrontCms.useEffect": ()=>{
            if (cachedCms) return;
            let active = true;
            fetchStorefrontCmsOnce().then({
                "useStorefrontCms.useEffect": (data)=>{
                    if (active && data) setCms(data);
                }
            }["useStorefrontCms.useEffect"]);
            return ({
                "useStorefrontCms.useEffect": ()=>{
                    active = false;
                }
            })["useStorefrontCms.useEffect"];
        }
    }["useStorefrontCms.useEffect"], []);
    return cms;
}
_s(useStorefrontCms, "HjiLBCNyp0/zi5tJBy22d1utcwo=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/formatters.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "computeGst",
    ()=>computeGst,
    "formatINR",
    ()=>formatINR,
    "formatPercent",
    ()=>formatPercent,
    "formatWeight",
    ()=>formatWeight,
    "slugify",
    ()=>slugify,
    "variantLabel",
    ()=>variantLabel
]);
// src/lib/formatters.ts
const inrFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
});
function formatINR(value) {
    return inrFormatter.format(Math.round(value));
}
function formatWeight(grams) {
    if (grams >= 1000) {
        return `${(grams / 1000).toFixed(2)} kg`;
    }
    return `${grams.toFixed(grams % 1 === 0 ? 0 : 2)} g`;
}
function slugify(input) {
    return input.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
}
function computeGst(taxableValue) {
    return taxableValue * 0.03;
}
function formatPercent(value) {
    return `${value.toFixed(1)}%`;
}
function variantLabel(metal, purity, weight) {
    return `${purity} ${metal} · ${formatWeight(weight)}`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/store.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "StoreProvider",
    ()=>StoreProvider,
    "isMongoId",
    ()=>isMongoId,
    "useStore",
    ()=>useStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/products.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api/client.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api/services.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api/adapters.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
// src/lib/store.tsx
"use client";
;
;
;
;
;
const isMongoId = (id)=>Boolean(id && /^[0-9a-fA-F]{24}$/.test(id));
const StoreContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
const CART_KEY = "aurelia.cart.v1";
const WISHLIST_KEY = "aurelia.wishlist.v1";
const PROMO_KEY = "aurelia.promo.v1";
const PROFILE_KEY = "aurelia.profile.v1";
const ADDRESSES_KEY = "aurelia.addresses.v1";
const ORDERS_KEY = "aurelia.orders.v1";
const STORE_EVENT = "aurelia:storage";
const DEFAULT_PROFILE = {
    fullName: "",
    email: "",
    phone: "",
    ringSize: "",
    occasionDate: ""
};
const EMPTY_CART = [];
const EMPTY_WISHLIST = [];
const EMPTY_ADDRESSES = [];
const EMPTY_ORDERS = [];
const snapshotCache = new Map();
function readSnapshot(key, fallback) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    let raw = null;
    try {
        raw = window.localStorage.getItem(key);
    } catch  {
        return fallback;
    }
    const cached = snapshotCache.get(key);
    if (cached && cached.raw === raw) {
        return cached.value;
    }
    let value = fallback;
    if (raw !== null) {
        try {
            value = JSON.parse(raw);
        } catch  {
            value = fallback;
        }
    }
    snapshotCache.set(key, {
        raw,
        value
    });
    return value;
}
function writeStorage(key, value) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const raw = JSON.stringify(value);
        window.localStorage.setItem(key, raw);
        snapshotCache.set(key, {
            raw,
            value
        });
        window.dispatchEvent(new Event(STORE_EVENT));
    } catch  {
    // Ignore storage quota or privacy-mode errors
    }
}
function subscribeStorage(callback) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const handler = ()=>callback();
    window.addEventListener("storage", handler);
    window.addEventListener(STORE_EVENT, handler);
    return ()=>{
        window.removeEventListener("storage", handler);
        window.removeEventListener(STORE_EVENT, handler);
    };
}
function StoreProvider({ children }) {
    _s();
    const cart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeStorage, {
        "StoreProvider.useSyncExternalStore[cart]": ()=>readSnapshot(CART_KEY, EMPTY_CART)
    }["StoreProvider.useSyncExternalStore[cart]"], {
        "StoreProvider.useSyncExternalStore[cart]": ()=>EMPTY_CART
    }["StoreProvider.useSyncExternalStore[cart]"]);
    const wishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeStorage, {
        "StoreProvider.useSyncExternalStore[wishlist]": ()=>readSnapshot(WISHLIST_KEY, EMPTY_WISHLIST)
    }["StoreProvider.useSyncExternalStore[wishlist]"], {
        "StoreProvider.useSyncExternalStore[wishlist]": ()=>EMPTY_WISHLIST
    }["StoreProvider.useSyncExternalStore[wishlist]"]);
    const promo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeStorage, {
        "StoreProvider.useSyncExternalStore[promo]": ()=>readSnapshot(PROMO_KEY, null)
    }["StoreProvider.useSyncExternalStore[promo]"], {
        "StoreProvider.useSyncExternalStore[promo]": ()=>null
    }["StoreProvider.useSyncExternalStore[promo]"]);
    const profile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeStorage, {
        "StoreProvider.useSyncExternalStore[profile]": ()=>readSnapshot(PROFILE_KEY, DEFAULT_PROFILE)
    }["StoreProvider.useSyncExternalStore[profile]"], {
        "StoreProvider.useSyncExternalStore[profile]": ()=>DEFAULT_PROFILE
    }["StoreProvider.useSyncExternalStore[profile]"]);
    const addresses = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeStorage, {
        "StoreProvider.useSyncExternalStore[addresses]": ()=>readSnapshot(ADDRESSES_KEY, EMPTY_ADDRESSES)
    }["StoreProvider.useSyncExternalStore[addresses]"], {
        "StoreProvider.useSyncExternalStore[addresses]": ()=>EMPTY_ADDRESSES
    }["StoreProvider.useSyncExternalStore[addresses]"]);
    const orders = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeStorage, {
        "StoreProvider.useSyncExternalStore[orders]": ()=>readSnapshot(ORDERS_KEY, EMPTY_ORDERS)
    }["StoreProvider.useSyncExternalStore[orders]"], {
        "StoreProvider.useSyncExternalStore[orders]": ()=>EMPTY_ORDERS
    }["StoreProvider.useSyncExternalStore[orders]"]);
    const [authUser, setAuthUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [authChecked, setAuthChecked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const syncAccountData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[syncAccountData]": async ()=>{
            const [meRes, addrRes, cartRes, wishRes, ordRes] = await Promise.allSettled([
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usersApi"].getMe(),
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usersApi"].getAddresses(),
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartApi"].get(),
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wishlistApi"].get(),
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ordersApi"].list({
                    page: 1,
                    limit: 25
                })
            ]);
            if (meRes.status === "fulfilled" && meRes.value.user) {
                const u = meRes.value.user;
                setAuthUser(u);
                const current = readSnapshot(PROFILE_KEY, DEFAULT_PROFILE);
                writeStorage(PROFILE_KEY, {
                    ...current,
                    fullName: u.name || current.fullName,
                    email: u.email || current.email,
                    phone: u.phone || current.phone,
                    ringSize: u.ringSize ?? current.ringSize,
                    occasionDate: u.occasionDate ?? current.occasionDate
                });
            }
            if (addrRes.status === "fulfilled" && Array.isArray(addrRes.value.addresses)) {
                writeStorage(ADDRESSES_KEY, addrRes.value.addresses.map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiAddress"]));
            }
            if (cartRes.status === "fulfilled" && cartRes.value.cart) {
                const mapped = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiCartItems"])(cartRes.value.cart);
                if (mapped.length > 0) writeStorage(CART_KEY, mapped);
                if (cartRes.value.cart.coupon?.code) {
                    writeStorage(PROMO_KEY, cartRes.value.cart.coupon.code);
                }
            }
            if (wishRes.status === "fulfilled" && wishRes.value.wishlist) {
                const ids = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiWishlistIds"])(wishRes.value.wishlist);
                if (ids.length > 0) writeStorage(WISHLIST_KEY, ids);
            }
            if (ordRes.status === "fulfilled" && Array.isArray(ordRes.value.orders)) {
                writeStorage(ORDERS_KEY, ordRes.value.orders.map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiOrder"]));
            }
        }
    }["StoreProvider.useCallback[syncAccountData]"], []);
    // Hydrate authenticated session asynchronously if an access token exists
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StoreProvider.useEffect": ()=>{
            let active = true;
            const token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAccessToken"])();
            if (!token) {
                Promise.resolve().then({
                    "StoreProvider.useEffect": ()=>{
                        if (active) setAuthChecked(true);
                    }
                }["StoreProvider.useEffect"]);
                return ({
                    "StoreProvider.useEffect": ()=>{
                        active = false;
                    }
                })["StoreProvider.useEffect"];
            }
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authApi"].me().then({
                "StoreProvider.useEffect": async ({ user })=>{
                    if (!active) return;
                    setAuthUser(user);
                    await syncAccountData();
                }
            }["StoreProvider.useEffect"]).catch({
                "StoreProvider.useEffect": ()=>{
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setAccessToken"])(null);
                    if (active) setAuthUser(null);
                }
            }["StoreProvider.useEffect"]).finally({
                "StoreProvider.useEffect": ()=>{
                    if (active) setAuthChecked(true);
                }
            }["StoreProvider.useEffect"]);
            return ({
                "StoreProvider.useEffect": ()=>{
                    active = false;
                }
            })["StoreProvider.useEffect"];
        }
    }["StoreProvider.useEffect"], [
        syncAccountData
    ]);
    const mergeGuestCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[mergeGuestCart]": async ()=>{
            const localCart = readSnapshot(CART_KEY, EMPTY_CART);
            const mergeable = localCart.filter({
                "StoreProvider.useCallback[mergeGuestCart].mergeable": (c)=>isMongoId(c.productId)
            }["StoreProvider.useCallback[mergeGuestCart].mergeable"]).map({
                "StoreProvider.useCallback[mergeGuestCart].mergeable": (c)=>({
                        productId: c.productId,
                        variantId: isMongoId(c.variantId) ? c.variantId : null,
                        quantity: c.quantity
                    })
            }["StoreProvider.useCallback[mergeGuestCart].mergeable"]);
            if (mergeable.length === 0) return;
            try {
                const { cart: apiCart } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartApi"].merge(mergeable);
                writeStorage(CART_KEY, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiCartItems"])(apiCart));
            } catch  {
            // Keep local guest items untouched if merge fails
            }
        }
    }["StoreProvider.useCallback[mergeGuestCart]"], []);
    const login = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[login]": async (email, password)=>{
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authApi"].login({
                email,
                password
            });
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setAccessToken"])(res.accessToken);
            setAuthUser(res.user);
            const current = readSnapshot(PROFILE_KEY, DEFAULT_PROFILE);
            writeStorage(PROFILE_KEY, {
                ...current,
                fullName: res.user.name || current.fullName,
                email: res.user.email || current.email,
                phone: res.user.phone || current.phone,
                ringSize: res.user.ringSize ?? current.ringSize,
                occasionDate: res.user.occasionDate ?? current.occasionDate
            });
            await mergeGuestCart();
            await syncAccountData();
        }
    }["StoreProvider.useCallback[login]"], [
        mergeGuestCart,
        syncAccountData
    ]);
    const register = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[register]": async (body)=>{
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authApi"].register(body);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setAccessToken"])(res.accessToken);
            setAuthUser(res.user);
            writeStorage(PROFILE_KEY, {
                ...DEFAULT_PROFILE,
                fullName: res.user.name,
                email: res.user.email,
                phone: res.user.phone || body.phone || ""
            });
            await mergeGuestCart();
            await syncAccountData();
        }
    }["StoreProvider.useCallback[register]"], [
        mergeGuestCart,
        syncAccountData
    ]);
    const logout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[logout]": async (allSessions = false)=>{
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authApi"].logout(allSessions);
            } catch  {
            // Clear local session even if backend is offline
            }
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setAccessToken"])(null);
            setAuthUser(null);
            writeStorage(PROFILE_KEY, DEFAULT_PROFILE);
        }
    }["StoreProvider.useCallback[logout]"], []);
    const addToCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[addToCart]": (item)=>{
            const prev = readSnapshot(CART_KEY, EMPTY_CART);
            const existing = prev.find({
                "StoreProvider.useCallback[addToCart].existing": (c)=>c.variantId === item.variantId
            }["StoreProvider.useCallback[addToCart].existing"]);
            const next = existing ? prev.map({
                "StoreProvider.useCallback[addToCart]": (c)=>c.variantId === item.variantId ? {
                        ...c,
                        quantity: c.quantity + item.quantity
                    } : c
            }["StoreProvider.useCallback[addToCart]"]) : [
                ...prev,
                item
            ];
            writeStorage(CART_KEY, next);
            if (authUser && isMongoId(item.productId)) {
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartApi"].addItem({
                    productId: item.productId,
                    variantId: isMongoId(item.variantId) ? item.variantId : null,
                    quantity: item.quantity
                }).then({
                    "StoreProvider.useCallback[addToCart]": ({ cart: apiCart })=>{
                        writeStorage(CART_KEY, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiCartItems"])(apiCart));
                    }
                }["StoreProvider.useCallback[addToCart]"]).catch({
                    "StoreProvider.useCallback[addToCart]": ()=>{
                    // Keep optimistic local update if server rejects/offline
                    }
                }["StoreProvider.useCallback[addToCart]"]);
            }
        }
    }["StoreProvider.useCallback[addToCart]"], [
        authUser
    ]);
    const removeFromCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[removeFromCart]": (variantId)=>{
            const prev = readSnapshot(CART_KEY, EMPTY_CART);
            const target = prev.find({
                "StoreProvider.useCallback[removeFromCart].target": (c)=>c.variantId === variantId
            }["StoreProvider.useCallback[removeFromCart].target"]);
            writeStorage(CART_KEY, prev.filter({
                "StoreProvider.useCallback[removeFromCart]": (c)=>c.variantId !== variantId
            }["StoreProvider.useCallback[removeFromCart]"]));
            if (authUser && target?.apiItemId && isMongoId(target.apiItemId)) {
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartApi"].removeItem(target.apiItemId).then({
                    "StoreProvider.useCallback[removeFromCart]": ({ cart: apiCart })=>{
                        writeStorage(CART_KEY, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiCartItems"])(apiCart));
                    }
                }["StoreProvider.useCallback[removeFromCart]"]).catch({
                    "StoreProvider.useCallback[removeFromCart]": ()=>{}
                }["StoreProvider.useCallback[removeFromCart]"]);
            }
        }
    }["StoreProvider.useCallback[removeFromCart]"], [
        authUser
    ]);
    const updateQty = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[updateQty]": (variantId, qty)=>{
            const prev = readSnapshot(CART_KEY, EMPTY_CART);
            const target = prev.find({
                "StoreProvider.useCallback[updateQty].target": (c)=>c.variantId === variantId
            }["StoreProvider.useCallback[updateQty].target"]);
            if (qty <= 0) {
                writeStorage(CART_KEY, prev.filter({
                    "StoreProvider.useCallback[updateQty]": (c)=>c.variantId !== variantId
                }["StoreProvider.useCallback[updateQty]"]));
                if (authUser && target?.apiItemId && isMongoId(target.apiItemId)) {
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartApi"].removeItem(target.apiItemId).catch({
                        "StoreProvider.useCallback[updateQty]": ()=>{}
                    }["StoreProvider.useCallback[updateQty]"]);
                }
                return;
            }
            writeStorage(CART_KEY, prev.map({
                "StoreProvider.useCallback[updateQty]": (c)=>c.variantId === variantId ? {
                        ...c,
                        quantity: qty
                    } : c
            }["StoreProvider.useCallback[updateQty]"]));
            if (authUser && target?.apiItemId && isMongoId(target.apiItemId)) {
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartApi"].updateItem(target.apiItemId, qty).then({
                    "StoreProvider.useCallback[updateQty]": ({ cart: apiCart })=>{
                        writeStorage(CART_KEY, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiCartItems"])(apiCart));
                    }
                }["StoreProvider.useCallback[updateQty]"]).catch({
                    "StoreProvider.useCallback[updateQty]": ()=>{}
                }["StoreProvider.useCallback[updateQty]"]);
            }
        }
    }["StoreProvider.useCallback[updateQty]"], [
        authUser
    ]);
    const clearCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[clearCart]": ()=>{
            writeStorage(CART_KEY, []);
            if (authUser) {
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartApi"].clear().catch({
                    "StoreProvider.useCallback[clearCart]": ()=>{}
                }["StoreProvider.useCallback[clearCart]"]);
            }
        }
    }["StoreProvider.useCallback[clearCart]"], [
        authUser
    ]);
    const toggleWishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[toggleWishlist]": (productId)=>{
            const prev = readSnapshot(WISHLIST_KEY, EMPTY_WISHLIST);
            const exists = prev.includes(productId);
            const next = exists ? prev.filter({
                "StoreProvider.useCallback[toggleWishlist]": (id)=>id !== productId
            }["StoreProvider.useCallback[toggleWishlist]"]) : [
                ...prev,
                productId
            ];
            writeStorage(WISHLIST_KEY, next);
            if (authUser && isMongoId(productId)) {
                (exists ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wishlistApi"].removeItem(productId) : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wishlistApi"].addItem(productId)).then({
                    "StoreProvider.useCallback[toggleWishlist]": ({ wishlist: wl })=>{
                        writeStorage(WISHLIST_KEY, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiWishlistIds"])(wl));
                    }
                }["StoreProvider.useCallback[toggleWishlist]"]).catch({
                    "StoreProvider.useCallback[toggleWishlist]": ()=>{}
                }["StoreProvider.useCallback[toggleWishlist]"]);
            }
        }
    }["StoreProvider.useCallback[toggleWishlist]"], [
        authUser
    ]);
    const updateProfile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[updateProfile]": async (next)=>{
            writeStorage(PROFILE_KEY, next);
            if (authUser) {
                const { user } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usersApi"].updateMe({
                    name: next.fullName || undefined,
                    email: next.email || undefined,
                    phone: next.phone || undefined,
                    ringSize: next.ringSize || undefined,
                    occasionDate: next.occasionDate || undefined
                });
                setAuthUser(user);
            }
        }
    }["StoreProvider.useCallback[updateProfile]"], [
        authUser
    ]);
    const clearProfile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[clearProfile]": ()=>{
            if (authUser) {
                void logout(false);
            } else {
                writeStorage(PROFILE_KEY, DEFAULT_PROFILE);
            }
        }
    }["StoreProvider.useCallback[clearProfile]"], [
        authUser,
        logout
    ]);
    const addAddress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[addAddress]": async (address)=>{
            if (authUser) {
                try {
                    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usersApi"].addAddress({
                        label: address.label,
                        fullName: address.recipient,
                        phone: address.phone,
                        line1: address.line1,
                        city: address.city,
                        state: address.state,
                        postalCode: address.pincode,
                        country: "India",
                        isDefault: address.isDefault
                    });
                    if (Array.isArray(res.addresses)) {
                        writeStorage(ADDRESSES_KEY, res.addresses.map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiAddress"]));
                        return;
                    }
                } catch  {
                // Fall back to local storage if offline
                }
            }
            const prev = readSnapshot(ADDRESSES_KEY, EMPTY_ADDRESSES);
            const makeDefault = address.isDefault || prev.length === 0;
            const cleaned = makeDefault ? prev.map({
                "StoreProvider.useCallback[addAddress]": (a)=>({
                        ...a,
                        isDefault: false
                    })
            }["StoreProvider.useCallback[addAddress]"]) : prev;
            const created = {
                ...address,
                id: `addr-${Date.now()}`,
                isDefault: makeDefault
            };
            writeStorage(ADDRESSES_KEY, [
                created,
                ...cleaned
            ]);
        }
    }["StoreProvider.useCallback[addAddress]"], [
        authUser
    ]);
    const updateAddress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[updateAddress]": async (id, patch)=>{
            if (authUser && isMongoId(id)) {
                try {
                    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usersApi"].updateAddress(id, {
                        label: patch.label,
                        fullName: patch.recipient,
                        phone: patch.phone,
                        line1: patch.line1,
                        city: patch.city,
                        state: patch.state,
                        postalCode: patch.pincode,
                        isDefault: patch.isDefault
                    });
                    if (Array.isArray(res.addresses)) {
                        writeStorage(ADDRESSES_KEY, res.addresses.map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiAddress"]));
                        return;
                    }
                } catch  {
                // Fall back to local update if offline
                }
            }
            const prev = readSnapshot(ADDRESSES_KEY, EMPTY_ADDRESSES);
            const next = prev.map({
                "StoreProvider.useCallback[updateAddress].next": (a)=>{
                    if (a.id === id) return {
                        ...a,
                        ...patch
                    };
                    if (patch.isDefault) return {
                        ...a,
                        isDefault: false
                    };
                    return a;
                }
            }["StoreProvider.useCallback[updateAddress].next"]);
            writeStorage(ADDRESSES_KEY, next);
        }
    }["StoreProvider.useCallback[updateAddress]"], [
        authUser
    ]);
    const removeAddress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[removeAddress]": async (id)=>{
            if (authUser && isMongoId(id)) {
                try {
                    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usersApi"].deleteAddress(id);
                    if (Array.isArray(res.addresses)) {
                        writeStorage(ADDRESSES_KEY, res.addresses.map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiAddress"]));
                        return;
                    }
                } catch  {
                // Fallback below
                }
            }
            const prev = readSnapshot(ADDRESSES_KEY, EMPTY_ADDRESSES);
            const filtered = prev.filter({
                "StoreProvider.useCallback[removeAddress].filtered": (a)=>a.id !== id
            }["StoreProvider.useCallback[removeAddress].filtered"]);
            if (filtered.length > 0 && !filtered.some({
                "StoreProvider.useCallback[removeAddress]": (a)=>a.isDefault
            }["StoreProvider.useCallback[removeAddress]"])) {
                filtered[0] = {
                    ...filtered[0],
                    isDefault: true
                };
            }
            writeStorage(ADDRESSES_KEY, filtered);
        }
    }["StoreProvider.useCallback[removeAddress]"], [
        authUser
    ]);
    const setDefaultAddress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[setDefaultAddress]": async (id)=>{
            if (authUser && isMongoId(id)) {
                try {
                    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usersApi"].updateAddress(id, {
                        isDefault: true
                    });
                    if (Array.isArray(res.addresses)) {
                        writeStorage(ADDRESSES_KEY, res.addresses.map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiAddress"]));
                        return;
                    }
                } catch  {
                // Fallback below
                }
            }
            const prev = readSnapshot(ADDRESSES_KEY, EMPTY_ADDRESSES);
            writeStorage(ADDRESSES_KEY, prev.map({
                "StoreProvider.useCallback[setDefaultAddress]": (a)=>({
                        ...a,
                        isDefault: a.id === id
                    })
            }["StoreProvider.useCallback[setDefaultAddress]"]));
        }
    }["StoreProvider.useCallback[setDefaultAddress]"], [
        authUser
    ]);
    const applyPromo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[applyPromo]": async (code)=>{
            const key = code.trim().toUpperCase();
            if (!key) return false;
            if (authUser) {
                try {
                    const { cart: apiCart } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartApi"].applyCoupon(key);
                    writeStorage(CART_KEY, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$adapters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapApiCartItems"])(apiCart));
                    writeStorage(PROMO_KEY, apiCart.coupon?.code || key);
                    return true;
                } catch  {
                // Fall back to local promo check if offline or mock cart
                }
            }
            if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROMO_CODES"][key]) {
                writeStorage(PROMO_KEY, key);
                return true;
            }
            return false;
        }
    }["StoreProvider.useCallback[applyPromo]"], [
        authUser
    ]);
    const removePromo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[removePromo]": ()=>{
            writeStorage(PROMO_KEY, null);
            if (authUser) {
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartApi"].removeCoupon().catch({
                    "StoreProvider.useCallback[removePromo]": ()=>{}
                }["StoreProvider.useCallback[removePromo]"]);
            }
        }
    }["StoreProvider.useCallback[removePromo]"], [
        authUser
    ]);
    const placeOrder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[placeOrder]": (shippingAddress)=>{
            const currentCart = readSnapshot(CART_KEY, EMPTY_CART);
            if (currentCart.length === 0) return null;
            const currentPromo = readSnapshot(PROMO_KEY, null);
            const orderSubtotal = currentCart.reduce({
                "StoreProvider.useCallback[placeOrder].orderSubtotal": (sum, c)=>sum + c.unitPrice * c.quantity
            }["StoreProvider.useCallback[placeOrder].orderSubtotal"], 0);
            const pct = currentPromo ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROMO_CODES"][currentPromo]?.percent ?? 0 : 0;
            const orderDiscount = Math.round(orderSubtotal * pct / 100);
            const orderTotal = Math.max(0, orderSubtotal - orderDiscount);
            const newOrder = {
                id: `AUR-${String(Date.now()).slice(-6)}`,
                placedAt: new Date().toISOString(),
                status: "Confirmed",
                items: currentCart,
                subtotal: orderSubtotal,
                discount: orderDiscount,
                total: orderTotal,
                promoCode: currentPromo,
                shippingAddress
            };
            const prevOrders = readSnapshot(ORDERS_KEY, EMPTY_ORDERS);
            writeStorage(ORDERS_KEY, [
                newOrder,
                ...prevOrders
            ]);
            writeStorage(CART_KEY, []);
            writeStorage(PROMO_KEY, null);
            return newOrder;
        }
    }["StoreProvider.useCallback[placeOrder]"], []);
    const subtotal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "StoreProvider.useMemo[subtotal]": ()=>cart.reduce({
                "StoreProvider.useMemo[subtotal]": (sum, c)=>sum + c.unitPrice * c.quantity
            }["StoreProvider.useMemo[subtotal]"], 0)
    }["StoreProvider.useMemo[subtotal]"], [
        cart
    ]);
    const discount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "StoreProvider.useMemo[discount]": ()=>{
            if (!promo) return 0;
            const pct = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROMO_CODES"][promo]?.percent ?? 0;
            return Math.round(subtotal * pct / 100);
        }
    }["StoreProvider.useMemo[discount]"], [
        promo,
        subtotal
    ]);
    const total = Math.max(0, subtotal - discount);
    const cartCount = cart.reduce((sum, c)=>sum + c.quantity, 0);
    const promoLabel = promo ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROMO_CODES"][promo]?.label ?? "Applied coupon" : null;
    const value = {
        authUser,
        isAuthenticated: Boolean(authUser),
        authChecked,
        login,
        register,
        logout,
        refreshAccountData: syncAccountData,
        cart,
        wishlist,
        profile,
        addresses,
        orders,
        promo,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        toggleWishlist,
        updateProfile,
        clearProfile,
        addAddress,
        updateAddress,
        removeAddress,
        setDefaultAddress,
        placeOrder,
        applyPromo,
        removePromo,
        subtotal,
        discount,
        total,
        cartCount,
        promoLabel
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StoreContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/lib/store.tsx",
        lineNumber: 704,
        columnNumber: 10
    }, this);
}
_s(StoreProvider, "5Kj4u6l2ZGFdbkT5IKd5TE6gy1U=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = StoreProvider;
function useStore() {
    _s1();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(StoreContext);
    if (!ctx) throw new Error("useStore must be used within StoreProvider");
    return ctx;
}
_s1(useStore, "/dMy7t63NXD4eYACoT93CePwGrg=");
var _c;
__turbopack_context__.k.register(_c, "StoreProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_1wszracmeaca3._.js.map