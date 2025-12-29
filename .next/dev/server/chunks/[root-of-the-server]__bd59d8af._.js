module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/mock-data.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mockAuditLogs",
    ()=>mockAuditLogs,
    "mockContracts",
    ()=>mockContracts,
    "mockDashboardStats",
    ()=>mockDashboardStats,
    "mockEmployers",
    ()=>mockEmployers,
    "mockIncidents",
    ()=>mockIncidents,
    "mockOnboardingRequests",
    ()=>mockOnboardingRequests,
    "mockTasks",
    ()=>mockTasks,
    "mockVerifications",
    ()=>mockVerifications,
    "mockWorkers",
    ()=>mockWorkers,
    "recentVerificationActivity",
    ()=>recentVerificationActivity,
    "riskDistributionData",
    ()=>riskDistributionData,
    "workersByStatusData",
    ()=>workersByStatusData
]);
const mockDashboardStats = {
    totalWorkers: 1247893,
    activeWorkers: 984521,
    totalVerifications24h: 89432,
    totalVerifications7d: 584932,
    greenVerifications: 72,
    yellowVerifications: 21,
    redVerifications: 7,
    openIncidents: 342,
    pendingBackgroundChecks: 1893
};
const mockWorkers = [
    {
        workerId: "NWIR-2024-001234",
        userId: "usr_001",
        tokenizedAadhaarRef: "TKN-XXXX-XXXX-1234",
        trustScore: 92,
        operationalClearanceLevel: 3,
        status: "active",
        backgroundCheckStatus: "cleared",
        deviceIds: [
            "dev_001"
        ],
        employerIds: [
            "emp_001",
            "emp_002"
        ],
        createdAt: new Date("2024-01-15"),
        updatedAt: new Date("2024-12-10")
    },
    {
        workerId: "NWIR-2024-005678",
        userId: "usr_002",
        tokenizedAadhaarRef: "TKN-XXXX-XXXX-5678",
        trustScore: 45,
        operationalClearanceLevel: 1,
        status: "investigation_pending",
        backgroundCheckStatus: "flagged",
        deviceIds: [
            "dev_002"
        ],
        employerIds: [
            "emp_003"
        ],
        createdAt: new Date("2024-03-20"),
        updatedAt: new Date("2024-12-09")
    },
    {
        workerId: "NWIR-2024-009012",
        userId: "usr_003",
        trustScore: 78,
        operationalClearanceLevel: 2,
        status: "active",
        backgroundCheckStatus: "cleared",
        deviceIds: [
            "dev_003"
        ],
        employerIds: [
            "emp_001"
        ],
        createdAt: new Date("2024-06-01"),
        updatedAt: new Date("2024-12-11")
    }
];
const mockEmployers = [
    {
        employerId: "emp_001",
        userId: "usr_emp_001",
        companyName: "Zomato",
        registrationNumber: "CIN-U74999KA2010PTC054392",
        authorizedRoles: [
            "delivery_partner"
        ],
        isVerified: true,
        createdAt: new Date("2023-01-01")
    },
    {
        employerId: "emp_002",
        userId: "usr_emp_002",
        companyName: "Swiggy",
        registrationNumber: "CIN-U93030KA2014PTC073434",
        authorizedRoles: [
            "delivery_partner"
        ],
        isVerified: true,
        createdAt: new Date("2023-02-15")
    },
    {
        employerId: "emp_003",
        userId: "usr_emp_003",
        companyName: "Amazon India",
        registrationNumber: "CIN-U51909KA2010PTC054312",
        authorizedRoles: [
            "delivery_associate",
            "warehouse_associate"
        ],
        isVerified: true,
        createdAt: new Date("2023-01-10")
    }
];
const mockContracts = [
    {
        contractId: "con_001",
        workerId: "NWIR-2024-001234",
        employerId: "emp_001",
        status: "active",
        signedContractHash: "sha256_abc123...",
        startDate: new Date("2024-01-15")
    },
    {
        contractId: "con_002",
        workerId: "NWIR-2024-001234",
        employerId: "emp_002",
        status: "active",
        signedContractHash: "sha256_def456...",
        startDate: new Date("2024-06-01")
    }
];
const mockVerifications = [
    {
        requestId: "ver_001",
        verifierId: "usr_security_001",
        verifierRole: "law_enforcement",
        workerId: "NWIR-2024-001234",
        result: "GREEN",
        reason: "Identity verified, active contract with Zomato",
        location: {
            lat: 28.6139,
            lng: 77.209
        },
        timestamp: new Date("2024-12-11T10:30:00")
    },
    {
        requestId: "ver_002",
        verifierId: "usr_security_002",
        verifierRole: "employer",
        workerId: "NWIR-2024-005678",
        result: "YELLOW",
        reason: "Background check pending review",
        location: {
            lat: 19.076,
            lng: 72.8777
        },
        timestamp: new Date("2024-12-11T09:15:00")
    },
    {
        requestId: "ver_003",
        verifierId: "usr_police_001",
        verifierRole: "law_enforcement",
        workerId: "NWIR-2024-009012",
        result: "GREEN",
        timestamp: new Date("2024-12-11T08:45:00")
    }
];
const mockIncidents = [
    {
        incidentId: "inc_001",
        workerId: "NWIR-2024-005678",
        reporterId: "usr_customer_001",
        type: "complaint",
        severity: "medium",
        description: "Delivery personnel was rude and delayed",
        status: "investigating",
        createdAt: new Date("2024-12-10")
    },
    {
        incidentId: "inc_002",
        workerId: "NWIR-2024-005678",
        reporterId: "usr_emp_003",
        type: "fraud",
        severity: "high",
        description: "Suspected package tampering reported",
        status: "open",
        createdAt: new Date("2024-12-09")
    }
];
const mockTasks = [
    {
        taskId: "task_001",
        workerId: "NWIR-2024-001234",
        employerId: "emp_001",
        orderId: "ORD-ZMT-123456",
        geoFence: {
            center: {
                lat: 28.6139,
                lng: 77.209
            },
            radiusMeters: 500
        },
        timeWindow: {
            start: new Date("2024-12-11T10:00:00"),
            end: new Date("2024-12-11T10:30:00")
        },
        status: "completed",
        createdAt: new Date("2024-12-11T09:45:00")
    }
];
const mockAuditLogs = [
    {
        logId: "log_001",
        actorId: "usr_admin_001",
        actorRole: "admin",
        action: "WORKER_STATUS_UPDATE",
        resource: "worker",
        resourceId: "NWIR-2024-005678",
        details: {
            previousStatus: "active",
            newStatus: "investigation_pending"
        },
        ipAddress: "192.168.1.100",
        timestamp: new Date("2024-12-11T10:00:00")
    },
    {
        logId: "log_002",
        actorId: "usr_police_001",
        actorRole: "law_enforcement",
        action: "VERIFICATION_REQUEST",
        resource: "verification",
        resourceId: "ver_001",
        details: {
            workerId: "NWIR-2024-001234",
            result: "GREEN"
        },
        timestamp: new Date("2024-12-11T10:30:00")
    }
];
const recentVerificationActivity = [
    {
        time: "00:00",
        verifications: 1234
    },
    {
        time: "02:00",
        verifications: 892
    },
    {
        time: "04:00",
        verifications: 543
    },
    {
        time: "06:00",
        verifications: 1876
    },
    {
        time: "08:00",
        verifications: 4532
    },
    {
        time: "10:00",
        verifications: 6789
    },
    {
        time: "12:00",
        verifications: 8934
    },
    {
        time: "14:00",
        verifications: 7654
    },
    {
        time: "16:00",
        verifications: 5432
    },
    {
        time: "18:00",
        verifications: 6123
    },
    {
        time: "20:00",
        verifications: 4321
    },
    {
        time: "22:00",
        verifications: 2345
    }
];
const riskDistributionData = [
    {
        name: "Low Risk (0-30)",
        value: 124893,
        color: "#10b981"
    },
    {
        name: "Medium Risk (31-60)",
        value: 89432,
        color: "#f59e0b"
    },
    {
        name: "High Risk (61-100)",
        value: 23412,
        color: "#ef4444"
    }
];
const workersByStatusData = [
    {
        status: "Active",
        count: 984521,
        color: "#10b981"
    },
    {
        status: "Suspended",
        count: 12432,
        color: "#f59e0b"
    },
    {
        status: "Investigation",
        count: 8934,
        color: "#ef4444"
    },
    {
        status: "Terminated",
        count: 242006,
        color: "#64748b"
    }
];
const mockOnboardingRequests = [
    {
        id: "OB-2024-001",
        workerId: "NWIR-2024-025567",
        name: "Suresh Yadav",
        phone: "+91 98123 45678",
        trustScore: 72,
        backgroundCheck: "cleared",
        submittedDate: new Date("2024-12-10"),
        status: "pending_approval"
    }
];
}),
"[project]/src/app/api/employer/bulk/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mock-data.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$xlsx$2f$xlsx$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/xlsx/xlsx.mjs [app-route] (ecmascript)");
;
;
;
function makeWorkerId() {
    return `NWIR-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
}
async function POST(req) {
    try {
        const url = new URL(req.url);
        const parseOnly = url.searchParams.get("parseOnly") === "1";
        const contentType = req.headers.get("content-type") || "";
        let items = [];
        if (contentType.includes("multipart/form-data")) {
            const form = await req.formData();
            const f = form.get("file");
            if (!f) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: "No file provided"
            }, {
                status: 400
            });
            const buf = await f.arrayBuffer();
            const wb = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$xlsx$2f$xlsx$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["read"](buf, {
                type: "array"
            });
            const first = wb.SheetNames[0];
            const json = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$xlsx$2f$xlsx$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["utils"].sheet_to_json(wb.Sheets[first], {
                defval: ""
            });
            items = json.map((r)=>({
                    workerId: r.workerId ?? r.workerID ?? r.id ?? "",
                    fullName: r.name ?? r.fullName ?? r.full_name ?? r[Object.keys(r)[0]] ?? "",
                    email: r.email ?? r.Email ?? r.emailAddress ?? "",
                    phone: r.phone ?? r.phoneNumber ?? r.mobile ?? "",
                    dateOfBirth: r.dateOfBirth ?? r.dob ?? "",
                    gender: r.gender ?? "",
                    city: r.city ?? "",
                    state: r.state ?? "",
                    pincode: r.pincode ?? r.pin ?? "",
                    role: r.role ?? r.Role ?? "",
                    zone: r.zone ?? r.Zone ?? "",
                    duration: r.duration ?? r.Duration ?? "",
                    startDate: r.startDate ?? r.StartDate ?? ""
                }));
            if (parseOnly) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    success: true,
                    data: {
                        parsed: items,
                        count: items.length
                    }
                });
            }
        } else {
            const body = await req.json();
            items = body?.items ?? [];
        }
        const errors = [];
        const createdWorkers = [];
        const onboarded = [];
        items.forEach((it, idx)=>{
            if (!it.fullName || !it.email) {
                errors.push({
                    index: idx,
                    message: "Name and email are required"
                });
                return;
            }
            let existing = undefined;
            if (it.workerId) {
                existing = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mockWorkers"].find((w)=>(w.workerId || "") === it.workerId);
            }
            if (!existing && it.email) {
                existing = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mockWorkers"].find((w)=>(w.email || "").toLowerCase() === it.email.toLowerCase());
            }
            let worker;
            if (existing) {
                worker = existing;
            } else {
                // create worker
                worker = {
                    workerId: makeWorkerId(),
                    userId: `usr_${Math.random().toString(36).slice(2, 10)}`,
                    fullName: it.fullName,
                    dateOfBirth: it.dateOfBirth ?? "",
                    gender: it.gender ?? "Other",
                    phone: it.phone ?? "",
                    email: it.email,
                    address: "",
                    city: it.city ?? "",
                    state: it.state ?? "",
                    pincode: it.pincode ?? "",
                    trustScore: 50,
                    operationalClearanceLevel: 1,
                    status: "active",
                    backgroundCheckStatus: Math.random() > 0.1 ? "cleared" : "pending",
                    policeVerificationStatus: "pending",
                    deviceIds: [],
                    employerIds: [
                        "emp_001"
                    ],
                    totalDeliveries: 0,
                    avgRating: 0,
                    totalComplaints: 0,
                    totalIncidents: 0,
                    geofenceViolations: 0,
                    trainingCompleted: false,
                    trainingDate: undefined,
                    bankAccountVerified: false,
                    panVerified: false,
                    createdAt: new Date(),
                    updatedAt: new Date()
                };
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mockWorkers"].push(worker);
                createdWorkers.push(worker);
            }
            // create onboarding request similar to single user flow
            const onboard = {
                id: `OB-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
                workerId: worker.workerId,
                name: worker.fullName,
                phone: worker.phone,
                trustScore: worker.trustScore ?? 50,
                backgroundCheck: worker.backgroundCheckStatus ?? "pending",
                submittedDate: new Date(),
                status: worker.backgroundCheckStatus === "cleared" ? "pending_approval" : "pending_verification",
                // onboarding details from row (if provided)
                role: it.role ?? "delivery_partner",
                zone: it.zone ?? "south_delhi",
                duration: it.duration ?? "3_months",
                startDate: function() {
                    const val = it.startDate;
                    if (!val) return new Date();
                    if (typeof val === "number") {
                        // Excel serial -> JS date
                        const epoch = Math.round((val - 25569) * 86400 * 1000);
                        return new Date(epoch);
                    }
                    const d = new Date(val);
                    return isNaN(d.getTime()) ? new Date() : d;
                }()
            };
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mockOnboardingRequests"].push(onboard);
            onboarded.push(onboard);
            // optionally add a contract record when approved later; for now we create a stub contract if bg cleared
            if (onboard.backgroundCheck === "cleared") {
                const con = {
                    contractId: `con_${Math.random().toString(36).slice(2, 8)}`,
                    workerId: worker.workerId,
                    employerId: "emp_001",
                    status: "active",
                    startDate: new Date()
                };
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mockContracts"].push(con);
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            data: {
                created: createdWorkers.length,
                onboarded,
                errors
            }
        });
    } catch (err) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: String(err?.message ?? err)
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__bd59d8af._.js.map