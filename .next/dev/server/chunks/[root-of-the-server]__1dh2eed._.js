module.exports = [
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/pages/api/[...slug].ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "config",
    ()=>config,
    "default",
    ()=>handler
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$express__$5b$external$5d$__$28$express$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$express$29$__ = __turbopack_context__.i("[externals]/express [external] (express, cjs, [project]/node_modules/express)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$routes$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/routes.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$routes$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$routes$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const app = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$express__$5b$external$5d$__$28$express$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$express$29$__["default"])();
app.use(__TURBOPACK__imported__module__$5b$externals$5d2f$express__$5b$external$5d$__$28$express$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$express$29$__["default"].json({
    limit: '10mb'
}));
app.use(__TURBOPACK__imported__module__$5b$externals$5d2f$express__$5b$external$5d$__$28$express$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$express$29$__["default"].urlencoded({
    extended: true
}));
app.use('/api', __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$routes$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["default"]);
app.use((err, req, res, next)=>{
    console.error('[EMS Global Error Handler]', err);
    res.status(500).json({
        error: 'Internal Server Error',
        message: err.message
    });
});
let dbConnected = false;
async function handler(req, res) {
    if (!dbConnected) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["connectToDatabase"])();
        dbConnected = true;
    }
    return new Promise((resolve)=>{
        app(req, res);
        res.on('finish', resolve);
    });
}
const config = {
    api: {
        bodyParser: false,
        externalResolver: true
    }
};
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/api/routes.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$express__$5b$external$5d$__$28$express$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$express$29$__ = __turbopack_context__.i("[externals]/express [external] (express, cjs, [project]/node_modules/express)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Organization$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/models/Organization.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Employee$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/models/Employee.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Department$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/models/Department.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Designation$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/models/Designation.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Attendance$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/models/Attendance.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Leave$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/models/Leave.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$ems$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/types/ems.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$api$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$ems$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$api$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$ems$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
;
const router = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$express__$5b$external$5d$__$28$express$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$express$29$__["Router"])();
// Helper to calculate date diff in days
function calculateDays(fromDate, toDate) {
    const start = new Date(fromDate);
    const end = new Date(toDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return isNaN(diffDays) || diffDays < 1 ? 1 : diffDays;
}
// Helper to map _id to id for frontend
const mapId = (doc)=>{
    if (!doc) return null;
    const obj = doc.toObject ? doc.toObject() : {
        ...doc
    };
    if (obj._id) {
        obj.id = obj._id.toString();
        delete obj._id;
    }
    if (obj.__v !== undefined) {
        delete obj.__v;
    }
    return obj;
};
// 1. Auth: Organization Registration
router.post('/auth/register-org', async (req, res)=>{
    try {
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$ems$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["OrgRegisterSchema"].parse(req.body);
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Organization$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["OrganizationModel"].findOne({
            email: {
                $regex: new RegExp(`^${parsed.email}$`, 'i')
            }
        });
        if (existing) {
            res.status(400).json({
                error: 'An organization with this email already exists'
            });
            return;
        }
        const passwordHash = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["hashPassword"])(parsed.password);
        const newOrg = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Organization$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["OrganizationModel"]({
            name: parsed.name,
            email: parsed.email,
            phone: parsed.phone,
            address: parsed.address,
            workingHours: parsed.workingHours,
            totalPaidLeaves: parsed.totalPaidLeaves,
            totalCasualLeaves: parsed.totalCasualLeaves,
            totalMedicalLeaves: parsed.totalMedicalLeaves,
            passwordHash
        });
        await newOrg.save();
        const session = {
            id: newOrg._id.toString(),
            email: newOrg.email,
            name: newOrg.name,
            role: 'ADMIN',
            orgId: newOrg._id.toString(),
            orgName: newOrg.name
        };
        const token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["generateToken"])(session);
        res.json({
            token,
            user: session,
            message: 'Organization registered successfully'
        });
    } catch (err) {
        res.status(400).json({
            error: err.errors ? err.errors[0].message : err.message || 'Registration failed'
        });
    }
});
// 2. Auth: Organization Login
router.post('/auth/login-org', async (req, res)=>{
    try {
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$ems$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["OrgLoginSchema"].parse(req.body);
        const org = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Organization$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["OrganizationModel"].findOne({
            email: {
                $regex: new RegExp(`^${parsed.email}$`, 'i')
            }
        });
        if (!org) {
            res.status(401).json({
                error: 'Invalid email or password'
            });
            return;
        }
        const isMatch = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["comparePassword"])(parsed.password, org.passwordHash);
        if (!isMatch) {
            res.status(401).json({
                error: 'Invalid email or password'
            });
            return;
        }
        const session = {
            id: org._id.toString(),
            email: org.email,
            name: org.name,
            role: 'ADMIN',
            orgId: org._id.toString(),
            orgName: org.name,
            profilePic: org.logo
        };
        const token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["generateToken"])(session);
        res.json({
            token,
            user: session
        });
    } catch (err) {
        res.status(400).json({
            error: err.message || 'Login failed'
        });
    }
});
// 3. Auth: Employee Login
router.post('/auth/login-emp', async (req, res)=>{
    try {
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$ems$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["EmpLoginSchema"].parse(req.body);
        const emp = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Employee$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["EmployeeModel"].findOne({
            email: {
                $regex: new RegExp(`^${parsed.email}$`, 'i')
            }
        });
        if (!emp) {
            res.status(401).json({
                error: 'Invalid email or password'
            });
            return;
        }
        const isMatch = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["comparePassword"])(parsed.password, emp.passwordHash);
        if (!isMatch) {
            res.status(401).json({
                error: 'Invalid email or password'
            });
            return;
        }
        const org = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Organization$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["OrganizationModel"].findById(emp.orgId);
        const session = {
            id: emp._id.toString(),
            email: emp.email,
            empId: emp.empId,
            name: `${emp.firstName} ${emp.lastName}`,
            role: 'EMPLOYEE',
            orgId: emp.orgId,
            orgName: org ? org.name : 'Organization',
            departmentName: emp.departmentName,
            designation: emp.designation,
            profilePic: emp.profilePic
        };
        const token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["generateToken"])(session);
        res.json({
            token,
            user: session
        });
    } catch (err) {
        res.status(400).json({
            error: err.message || 'Employee login failed'
        });
    }
});
// Middleware for securing subsequent routes
const authMiddleware = (req, res, next)=>{
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({
            error: 'Unauthorized: No token provided'
        });
        return;
    }
    const token = authHeader.split(' ')[1];
    const decoded = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["verifyToken"])(token);
    if (!decoded) {
        res.status(401).json({
            error: 'Unauthorized: Invalid token'
        });
        return;
    }
    req.user = decoded;
    next();
};
router.use(authMiddleware);
// 4. Organization Details
router.get('/org', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const org = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Organization$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["OrganizationModel"].findById(orgId);
        if (!org) {
            res.status(404).json({
                error: 'Organization not found'
            });
            return;
        }
        res.json(mapId(org));
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
router.put('/org', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const org = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Organization$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["OrganizationModel"].findById(orgId);
        if (!org) {
            res.status(404).json({
                error: 'Organization not found'
            });
            return;
        }
        Object.assign(org, req.body);
        await org.save();
        res.json(mapId(org));
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
// 5. Departments CRUD
router.get('/departments', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const depts = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Department$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["DepartmentModel"].find({
            orgId
        });
        const updatedDepts = await Promise.all(depts.map(async (d)=>{
            const count = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Employee$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["EmployeeModel"].countDocuments({
                orgId,
                $or: [
                    {
                        departmentId: d._id.toString()
                    },
                    {
                        departmentName: d.name
                    }
                ]
            });
            d.employeeCount = count;
            await d.save();
            return mapId(d);
        }));
        res.json(updatedDepts);
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
router.post('/departments', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$ems$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["DepartmentSchema"].parse(req.body);
        const newDept = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Department$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["DepartmentModel"]({
            orgId,
            name: parsed.name,
            code: parsed.code.toUpperCase(),
            description: parsed.description || '',
            headName: parsed.headName || 'Unassigned',
            employeeCount: 0
        });
        await newDept.save();
        res.json(mapId(newDept));
    } catch (err) {
        res.status(400).json({
            error: err.errors && err.errors.length > 0 ? err.errors[0].message : err.message || 'Invalid data'
        });
    }
});
router.put('/departments/:id', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const { id } = req.params;
        const dept = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Department$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["DepartmentModel"].findOne({
            _id: id,
            orgId
        });
        if (!dept) {
            res.status(404).json({
                error: 'Department not found'
            });
            return;
        }
        Object.assign(dept, req.body);
        await dept.save();
        res.json(mapId(dept));
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
router.delete('/departments/:id', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const { id } = req.params;
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Department$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["DepartmentModel"].findOneAndDelete({
            _id: id,
            orgId
        });
        res.json({
            success: true,
            message: 'Department deleted'
        });
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
// 6. Designations
router.get('/designations', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const desgs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Designation$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["DesignationModel"].find({
            orgId
        });
        res.json(desgs.map(mapId));
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
router.post('/designations', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$ems$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["DesignationSchema"].parse(req.body);
        const dept = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Department$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["DepartmentModel"].findOne({
            _id: parsed.departmentId,
            orgId
        });
        const newDesg = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Designation$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["DesignationModel"]({
            orgId,
            title: parsed.title,
            departmentId: parsed.departmentId,
            departmentName: dept ? dept.name : 'General',
            level: parsed.level || 'Mid'
        });
        await newDesg.save();
        res.json(mapId(newDesg));
    } catch (err) {
        res.status(400).json({
            error: err.errors && err.errors.length > 0 ? err.errors[0].message : err.message || 'Invalid designation data'
        });
    }
});
router.delete('/designations/:id', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const { id } = req.params;
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Designation$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["DesignationModel"].findOneAndDelete({
            _id: id,
            orgId
        });
        res.json({
            success: true
        });
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
// 7. Employees Management
router.get('/employees', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const emps = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Employee$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["EmployeeModel"].find({
            orgId
        });
        res.json(emps.map(mapId));
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
router.post('/employees', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$ems$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["AddEmployeeSchema"].parse(req.body);
        const existingEmp = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Employee$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["EmployeeModel"].findOne({
            email: {
                $regex: new RegExp(`^${parsed.email}$`, 'i')
            }
        });
        if (existingEmp) {
            res.status(400).json({
                error: 'This email is already in use by another employee account.'
            });
            return;
        }
        const totalEmps = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Employee$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["EmployeeModel"].countDocuments();
        const nextNum = totalEmps + 1;
        const empId = `EMP${String(nextNum).padStart(4, '0')}`;
        const randomPass = `Pass#${Math.floor(1000 + Math.random() * 9000)}`;
        const passwordHash = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["hashPassword"])(randomPass);
        const dept = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Department$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["DepartmentModel"].findOne({
            _id: parsed.departmentId,
            orgId
        });
        const deptName = dept ? dept.name : 'General';
        const org = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Organization$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["OrganizationModel"].findById(orgId);
        const newEmp = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Employee$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["EmployeeModel"]({
            orgId,
            empId,
            firstName: parsed.firstName,
            lastName: parsed.lastName,
            email: parsed.email,
            phone: parsed.phone,
            departmentId: parsed.departmentId,
            departmentName: deptName,
            designation: parsed.designation,
            joiningDate: parsed.joiningDate,
            address: parsed.address || '',
            profilePic: `https://api.dicebear.com/7.x/avataaars/svg?seed=${parsed.firstName}`,
            status: 'Active',
            passwordHash,
            rawInitialPassword: randomPass,
            leaveBalance: {
                casual: org?.totalCasualLeaves || 12,
                medical: org?.totalMedicalLeaves || 10,
                paid: org?.totalPaidLeaves || 15
            }
        });
        await newEmp.save();
        res.json({
            employee: mapId(newEmp),
            generatedCredentials: {
                empId,
                username: parsed.email,
                password: randomPass
            }
        });
    } catch (err) {
        res.status(400).json({
            error: err.errors ? err.errors[0].message : err.message || 'Error adding employee'
        });
    }
});
router.put('/employees/:id', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const { id } = req.params;
        const emp = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Employee$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["EmployeeModel"].findOne({
            _id: id,
            orgId
        });
        if (!emp) {
            res.status(404).json({
                error: 'Employee not found'
            });
            return;
        }
        Object.assign(emp, req.body);
        await emp.save();
        res.json(mapId(emp));
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
router.post('/employees/:id/reset-password', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const { id } = req.params;
        const emp = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Employee$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["EmployeeModel"].findOne({
            _id: id,
            orgId
        });
        if (!emp) {
            res.status(404).json({
                error: 'Employee not found'
            });
            return;
        }
        const newPassword = `Reset#${Math.floor(1000 + Math.random() * 9000)}`;
        emp.rawInitialPassword = newPassword;
        emp.passwordHash = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["hashPassword"])(newPassword);
        await emp.save();
        res.json({
            success: true,
            empId: emp.empId,
            newPassword
        });
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
// 8. Attendance Records & Punch In/Out
router.get('/attendance', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const { empId } = req.query;
        const query = empId ? {
            empId: empId,
            orgId
        } : {
            orgId
        };
        const records = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Attendance$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["AttendanceModel"].find(query);
        res.json(records.map(mapId));
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
router.post('/attendance/punch-in', async (req, res)=>{
    try {
        const { empId, empName, departmentName } = req.body;
        if (!empId) {
            res.status(400).json({
                error: 'Employee ID required'
            });
            return;
        }
        const todayStr = new Date().toISOString().split('T')[0];
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Attendance$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["AttendanceModel"].findOne({
            empId,
            date: todayStr
        });
        if (existing) {
            res.status(400).json({
                error: 'You have already punched in for today!',
                existingRecord: mapId(existing)
            });
            return;
        }
        const orgId = req.user.orgId;
        const nowIso = new Date().toISOString();
        const newRecord = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Attendance$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["AttendanceModel"]({
            orgId,
            empId,
            empName: empName || 'Employee',
            departmentName: departmentName || 'General',
            date: todayStr,
            punchIn: nowIso,
            status: 'Working'
        });
        await newRecord.save();
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Employee$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["EmployeeModel"].findOneAndUpdate({
            empId
        }, {
            status: 'Active'
        });
        res.json(mapId(newRecord));
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
router.post('/attendance/punch-out', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const { empId } = req.body;
        const todayStr = new Date().toISOString().split('T')[0];
        const record = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Attendance$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["AttendanceModel"].findOne({
            empId,
            date: todayStr,
            punchOut: null,
            orgId
        });
        if (!record) {
            res.status(400).json({
                error: 'No active punch-in session found for today'
            });
            return;
        }
        const punchOutIso = new Date().toISOString();
        const pInTime = new Date(record.punchIn).getTime();
        const pOutTime = new Date(punchOutIso).getTime();
        const diffMs = pOutTime - pInTime;
        const hours = parseFloat((diffMs / (1000 * 60 * 60)).toFixed(2));
        const regularHours = Math.min(hours, 8.0);
        const overtime = parseFloat(Math.max(0, hours - 8.0).toFixed(2));
        record.punchOut = punchOutIso;
        record.workedHours = hours;
        record.regularHours = regularHours;
        record.overtime = overtime;
        record.status = 'Completed Shift';
        await record.save();
        res.json(mapId(record));
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
// 9. Leave Management
router.get('/leaves', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const { empId } = req.query;
        const query = empId ? {
            empId: empId,
            orgId
        } : {
            orgId
        };
        const leaves = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Leave$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LeaveModel"].find(query);
        res.json(leaves.map(mapId));
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
router.post('/leaves', async (req, res)=>{
    try {
        const { empId, empName, departmentName, leaveType, reason, fromDate, toDate, isHalfDay } = req.body;
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$ems$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LeaveRequestSchema"].parse({
            leaveType,
            reason,
            fromDate,
            toDate,
            isHalfDay
        });
        const totalDays = isHalfDay ? 0.5 : calculateDays(fromDate, toDate);
        const orgId = req.user.orgId;
        const newLeave = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Leave$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LeaveModel"]({
            orgId,
            empId,
            empName: empName || 'Employee',
            departmentName: departmentName || 'General',
            leaveType,
            reason,
            fromDate,
            toDate,
            totalDays,
            isHalfDay: !!isHalfDay,
            status: 'Pending',
            appliedOn: new Date().toISOString().split('T')[0]
        });
        await newLeave.save();
        res.json(mapId(newLeave));
    } catch (err) {
        res.status(400).json({
            error: err.errors ? err.errors[0].message : err.message || 'Invalid leave request'
        });
    }
});
router.put('/leaves/:id/action', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const { id } = req.params;
        const { status, actionReason } = req.body; // 'Approved' | 'Rejected'
        const leave = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Leave$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LeaveModel"].findOne({
            _id: id,
            orgId
        });
        if (!leave) {
            res.status(404).json({
                error: 'Leave request not found'
            });
            return;
        }
        leave.status = status;
        if (actionReason) leave.actionReason = actionReason;
        await leave.save();
        if (status === 'Approved') {
            const emp = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Employee$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["EmployeeModel"].findOne({
                empId: leave.empId
            });
            if (emp) {
                const typeKey = leave.leaveType.toLowerCase();
                if (emp.leaveBalance[typeKey] !== undefined) {
                    emp.leaveBalance[typeKey] = Math.max(0, emp.leaveBalance[typeKey] - leave.totalDays);
                }
                await emp.save();
            }
        }
        res.json(mapId(leave));
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
// 10. Admin Metrics & Today Status
router.get('/admin/metrics', async (req, res)=>{
    try {
        const orgId = req.user.orgId;
        const todayStr = new Date().toISOString().split('T')[0];
        const [emps, todayAtt, leaves, depts] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Employee$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["EmployeeModel"].find({
                orgId
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Attendance$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["AttendanceModel"].find({
                date: todayStr,
                orgId
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Leave$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["LeaveModel"].find({
                orgId
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Department$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["DepartmentModel"].find({
                orgId
            })
        ]);
        const totalEmployees = emps.length;
        const presentToday = todayAtt.filter((a)=>a.status === 'Working' || a.status === 'Completed Shift' || a.status === 'Present').length;
        const onLeave = emps.filter((e)=>leaves.some((l)=>l.empId === e.empId && l.status === 'Approved' && l.fromDate <= todayStr && l.toDate >= todayStr)).length;
        const absentToday = Math.max(0, totalEmployees - presentToday - onLeave);
        const pendingLeaves = leaves.filter((l)=>l.status === 'Pending').length;
        const totalWorkedHrs = todayAtt.reduce((sum, a)=>sum + (a.workedHours || 0), 0);
        const averageWorkingHours = presentToday > 0 ? parseFloat((totalWorkedHrs / presentToday).toFixed(1)) : 8.0;
        const attendancePercentage = totalEmployees > 0 ? Math.round(presentToday / totalEmployees * 100) : 100;
        const todayStatusList = emps.map((emp)=>{
            const activeLeave = leaves.find((l)=>l.empId === emp.empId && l.status === 'Approved' && l.fromDate <= todayStr && l.toDate >= todayStr);
            const rec = todayAtt.find((a)=>a.empId === emp.empId);
            let status = activeLeave ? 'On Leave' : rec ? rec.status : 'Absent';
            return {
                empId: emp.empId,
                empName: `${emp.firstName} ${emp.lastName}`,
                departmentName: emp.departmentName,
                designation: emp.designation,
                status,
                punchIn: rec ? rec.punchIn : undefined,
                punchOut: rec ? rec.punchOut : undefined,
                workedHours: rec ? rec.workedHours : 0
            };
        });
        res.json({
            metrics: {
                totalEmployees,
                presentToday,
                absentToday,
                onLeave,
                pendingLeaves,
                totalDepartments: depts.length,
                averageWorkingHours,
                attendancePercentage
            },
            todayStatusList
        });
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
const __TURBOPACK__default__export__ = router;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/auth.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "comparePassword",
    ()=>comparePassword,
    "generateToken",
    ()=>generateToken,
    "hashPassword",
    ()=>hashPassword,
    "verifyToken",
    ()=>verifyToken
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$jsonwebtoken__$5b$external$5d$__$28$jsonwebtoken$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$jsonwebtoken$29$__ = __turbopack_context__.i("[externals]/jsonwebtoken [external] (jsonwebtoken, cjs, [project]/node_modules/jsonwebtoken)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$bcryptjs__$5b$external$5d$__$28$bcryptjs$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$bcryptjs$29$__ = __turbopack_context__.i("[externals]/bcryptjs [external] (bcryptjs, esm_import, [project]/node_modules/bcryptjs)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$bcryptjs__$5b$external$5d$__$28$bcryptjs$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$bcryptjs$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$bcryptjs__$5b$external$5d$__$28$bcryptjs$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$bcryptjs$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
const JWT_SECRET = process.env.JWT_SECRET || 'ems_super_secret_jwt_key_2026_production';
async function hashPassword(password) {
    const salt = await __TURBOPACK__imported__module__$5b$externals$5d2f$bcryptjs__$5b$external$5d$__$28$bcryptjs$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$bcryptjs$29$__["default"].genSalt(10);
    return __TURBOPACK__imported__module__$5b$externals$5d2f$bcryptjs__$5b$external$5d$__$28$bcryptjs$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$bcryptjs$29$__["default"].hash(password, salt);
}
async function comparePassword(password, hash) {
    if (!hash) return false;
    // If hash starts with $2a$ or $2b$, it's bcrypt
    if (hash.startsWith('$2a$') || hash.startsWith('$2b$')) {
        return __TURBOPACK__imported__module__$5b$externals$5d2f$bcryptjs__$5b$external$5d$__$28$bcryptjs$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$bcryptjs$29$__["default"].compare(password, hash);
    }
    // Fallback for direct plain string match in demo seed
    return password === hash;
}
function generateToken(session) {
    return __TURBOPACK__imported__module__$5b$externals$5d2f$jsonwebtoken__$5b$external$5d$__$28$jsonwebtoken$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$jsonwebtoken$29$__["default"].sign(session, JWT_SECRET, {
        expiresIn: '7d'
    });
}
function verifyToken(token) {
    try {
        const decoded = __TURBOPACK__imported__module__$5b$externals$5d2f$jsonwebtoken__$5b$external$5d$__$28$jsonwebtoken$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$jsonwebtoken$29$__["default"].verify(token, JWT_SECRET);
        return decoded;
    } catch  {
        return null;
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/db.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "connectToDatabase",
    ()=>connectToDatabase
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs, [project]/node_modules/mongoose)");
;
let isConnected = false;
async function connectToDatabase() {
    if (isConnected) return;
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri || mongoUri.trim() === '' || !mongoUri.startsWith('mongodb://') && !mongoUri.startsWith('mongodb+srv://')) {
        console.log('[EMS DB] MONGODB_URI not set or invalid.');
        return;
    }
    try {
        __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].connection.on('disconnected', ()=>{
            console.log('[EMS DB] MongoDB disconnected.');
            isConnected = false;
        });
        const db = await __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].connect(mongoUri, {
            serverSelectionTimeoutMS: 5000
        });
        isConnected = db.connections[0].readyState === 1;
        console.log('[EMS DB] Successfully connected to MongoDB.');
    } catch (error) {
        console.log('[EMS DB] MongoDB connection failed.', error);
        isConnected = false;
    }
}
}),
"[project]/src/models/Attendance.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AttendanceModel",
    ()=>AttendanceModel
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs, [project]/node_modules/mongoose)");
;
const AttendanceSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["Schema"]({
    orgId: {
        type: String,
        required: true
    },
    empId: {
        type: String,
        required: true
    },
    empName: {
        type: String,
        required: true
    },
    departmentName: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    punchIn: {
        type: String,
        required: true
    },
    punchOut: {
        type: String,
        default: null
    },
    workedHours: {
        type: Number,
        default: 0
    },
    regularHours: {
        type: Number,
        default: 0
    },
    overtime: {
        type: Number,
        default: 0
    },
    status: {
        type: String,
        enum: [
            'Present',
            'Absent',
            'On Leave',
            'Working',
            'Completed Shift',
            'Late Entry'
        ],
        required: true
    }
});
const AttendanceModel = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].models.Attendance || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].model('Attendance', AttendanceSchema);
}),
"[project]/src/models/Department.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DepartmentModel",
    ()=>DepartmentModel
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs, [project]/node_modules/mongoose)");
;
const DepartmentSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["Schema"]({
    orgId: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    code: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    headName: {
        type: String
    },
    employeeCount: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
const DepartmentModel = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].models.Department || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].model('Department', DepartmentSchema);
}),
"[project]/src/models/Designation.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DesignationModel",
    ()=>DesignationModel
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs, [project]/node_modules/mongoose)");
;
const DesignationSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["Schema"]({
    orgId: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    departmentId: {
        type: String,
        required: true
    },
    departmentName: {
        type: String,
        required: true
    },
    level: {
        type: String
    }
});
const DesignationModel = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].models.Designation || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].model('Designation', DesignationSchema);
}),
"[project]/src/models/Employee.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EmployeeModel",
    ()=>EmployeeModel
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs, [project]/node_modules/mongoose)");
;
const EmployeeSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["Schema"]({
    orgId: {
        type: String,
        required: true
    },
    empId: {
        type: String,
        required: true,
        unique: true
    },
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    departmentId: {
        type: String,
        required: true
    },
    departmentName: {
        type: String,
        required: true
    },
    designation: {
        type: String,
        required: true
    },
    joiningDate: {
        type: String,
        required: true
    },
    passwordHash: {
        type: String,
        required: true
    },
    rawInitialPassword: {
        type: String
    },
    address: {
        type: String,
        default: ''
    },
    profilePic: {
        type: String
    },
    status: {
        type: String,
        enum: [
            'Active',
            'Inactive',
            'On Leave'
        ],
        default: 'Active'
    },
    leaveBalance: {
        casual: {
            type: Number,
            default: 12
        },
        medical: {
            type: Number,
            default: 10
        },
        paid: {
            type: Number,
            default: 15
        }
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
const EmployeeModel = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].models.Employee || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].model('Employee', EmployeeSchema);
}),
"[project]/src/models/Leave.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LeaveModel",
    ()=>LeaveModel
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs, [project]/node_modules/mongoose)");
;
const LeaveSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["Schema"]({
    orgId: {
        type: String,
        required: true
    },
    empId: {
        type: String,
        required: true
    },
    empName: {
        type: String,
        required: true
    },
    departmentName: {
        type: String,
        required: true
    },
    leaveType: {
        type: String,
        enum: [
            'Casual',
            'Medical',
            'Paid'
        ],
        required: true
    },
    reason: {
        type: String,
        required: true
    },
    fromDate: {
        type: String,
        required: true
    },
    toDate: {
        type: String,
        required: true
    },
    totalDays: {
        type: Number,
        required: true
    },
    isHalfDay: {
        type: Boolean,
        default: false
    },
    status: {
        type: String,
        enum: [
            'Pending',
            'Approved',
            'Rejected'
        ],
        default: 'Pending'
    },
    appliedOn: {
        type: String,
        required: true
    },
    actionReason: {
        type: String
    }
});
const LeaveModel = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].models.Leave || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].model('Leave', LeaveSchema);
}),
"[project]/src/models/Organization.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OrganizationModel",
    ()=>OrganizationModel
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs, [project]/node_modules/mongoose)");
;
const OrganizationSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["Schema"]({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    passwordHash: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    logo: {
        type: String
    },
    workingHours: {
        type: Number,
        required: true,
        default: 8
    },
    totalPaidLeaves: {
        type: Number,
        required: true,
        default: 15
    },
    totalCasualLeaves: {
        type: Number,
        required: true,
        default: 12
    },
    totalMedicalLeaves: {
        type: Number,
        required: true,
        default: 10
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
const OrganizationModel = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].models.Organization || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].model('Organization', OrganizationSchema);
}),
"[project]/src/types/ems.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "AddEmployeeSchema",
    ()=>AddEmployeeSchema,
    "DepartmentSchema",
    ()=>DepartmentSchema,
    "DesignationSchema",
    ()=>DesignationSchema,
    "EmpLoginSchema",
    ()=>EmpLoginSchema,
    "LeaveRequestSchema",
    ()=>LeaveRequestSchema,
    "OrgLoginSchema",
    ()=>OrgLoginSchema,
    "OrgProfileUpdateSchema",
    ()=>OrgProfileUpdateSchema,
    "OrgRegisterSchema",
    ()=>OrgRegisterSchema,
    "ProfileUpdateSchema",
    ()=>ProfileUpdateSchema
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__ = __turbopack_context__.i("[externals]/zod [external] (zod, esm_import, [project]/node_modules/zod)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const OrgRegisterSchema = __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(2, 'Organization name must be at least 2 characters'),
    email: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().email('Invalid email address'),
    password: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(6, 'Password must be at least 6 characters'),
    phone: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(7, 'Valid phone number is required'),
    address: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(5, 'Address must be at least 5 characters'),
    workingHours: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].number().min(1, 'Target working hours must be greater than 0').max(24, 'Cannot exceed 24 hours'),
    totalPaidLeaves: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].number().min(0, 'Cannot be negative'),
    totalCasualLeaves: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].number().min(0, 'Cannot be negative'),
    totalMedicalLeaves: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].number().min(0, 'Cannot be negative')
});
const OrgLoginSchema = __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].object({
    email: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().email('Invalid email address'),
    password: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(1, 'Password is required')
});
const EmpLoginSchema = __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].object({
    email: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().email('Invalid email address'),
    password: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(1, 'Password is required')
});
const AddEmployeeSchema = __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].object({
    firstName: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(2, 'First name is required'),
    lastName: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(1, 'Last name is required'),
    email: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().email('Valid email address required'),
    phone: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(7, 'Valid phone number required'),
    departmentId: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(1, 'Department selection required'),
    designation: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(1, 'Designation is required'),
    joiningDate: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(1, 'Joining date required'),
    address: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().optional()
});
const DepartmentSchema = __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(2, 'Department name is required'),
    code: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(2, 'Code is required (e.g. HR, IT)'),
    description: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().optional(),
    headName: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().optional()
});
const DesignationSchema = __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].object({
    title: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(2, 'Designation title is required'),
    departmentId: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(1, 'Department is required'),
    level: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().optional()
});
const LeaveRequestSchema = __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].object({
    leaveType: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].enum([
        'Casual',
        'Medical',
        'Paid'
    ]),
    reason: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(5, 'Please provide a clear reason for leave (min 5 chars)'),
    fromDate: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(1, 'From date is required'),
    toDate: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(1, 'To date is required'),
    isHalfDay: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].boolean().optional()
});
const ProfileUpdateSchema = __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].object({
    phone: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(7, 'Valid phone number is required'),
    address: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(5, 'Address is required'),
    profilePic: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().optional()
});
const OrgProfileUpdateSchema = __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(2, 'Organization name required'),
    phone: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(7, 'Phone number required'),
    address: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().min(5, 'Address required'),
    logo: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().optional()
});
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1dh2eed._.js.map