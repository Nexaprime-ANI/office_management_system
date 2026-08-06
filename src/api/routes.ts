import { Router, Request, Response, NextFunction } from 'express';
import { hashPassword, comparePassword, generateToken, verifyToken } from '../lib/auth';
import { OrganizationModel } from '../models/Organization';
import { EmployeeModel } from '../models/Employee';
import { DepartmentModel } from '../models/Department';
import { DesignationModel } from '../models/Designation';
import { AttendanceModel } from '../models/Attendance';
import { LeaveModel } from '../models/Leave';
import {
  OrgRegisterSchema,
  OrgLoginSchema,
  EmpLoginSchema,
  AddEmployeeSchema,
  DepartmentSchema,
  DesignationSchema,
  LeaveRequestSchema,
} from '../types/ems';

const router = Router();

// Helper to calculate date diff in days
function calculateDays(fromDate: string, toDate: string): number {
  const start = new Date(fromDate);
  const end = new Date(toDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  return isNaN(diffDays) || diffDays < 1 ? 1 : diffDays;
}

// Helper to map _id to id for frontend
const mapId = (doc: any) => {
  if (!doc) return null;
  const obj = doc.toObject ? doc.toObject() : { ...doc };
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
router.post('/auth/register-org', async (req: Request, res: Response): Promise<void> => {
  try {
    const parsed = OrgRegisterSchema.parse(req.body);
    
    const existing = await OrganizationModel.findOne({ email: { $regex: new RegExp(`^${parsed.email}$`, 'i') } });
    if (existing) {
      res.status(400).json({ error: 'An organization with this email already exists' });
      return;
    }

    const passwordHash = await hashPassword(parsed.password);
    
    const newOrg = new OrganizationModel({
      name: parsed.name,
      email: parsed.email,
      phone: parsed.phone,
      address: parsed.address,
      workingHours: parsed.workingHours,
      totalPaidLeaves: parsed.totalPaidLeaves,
      totalCasualLeaves: parsed.totalCasualLeaves,
      totalMedicalLeaves: parsed.totalMedicalLeaves,
      passwordHash,
    });
    
    await newOrg.save();

    const session = {
      id: newOrg._id.toString(),
      email: newOrg.email,
      name: newOrg.name,
      role: 'ADMIN' as const,
      orgId: newOrg._id.toString(),
      orgName: newOrg.name,
    };

    const token = generateToken(session);
    res.json({ token, user: session, message: 'Organization registered successfully' });
  } catch (err: any) {
    res.status(400).json({ error: err.errors ? err.errors[0].message : err.message || 'Registration failed' });
  }
});

// 2. Auth: Organization Login
router.post('/auth/login-org', async (req: Request, res: Response): Promise<void> => {
  try {
    const parsed = OrgLoginSchema.parse(req.body);
    const org = await OrganizationModel.findOne({ email: { $regex: new RegExp(`^${parsed.email}$`, 'i') } });

    if (!org) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }

    const isMatch = await comparePassword(parsed.password, org.passwordHash);
    if (!isMatch) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }

    const session = {
      id: org._id.toString(),
      email: org.email,
      name: org.name,
      role: 'ADMIN' as const,
      orgId: org._id.toString(),
      orgName: org.name,
      profilePic: org.logo,
    };

    const token = generateToken(session);
    res.json({ token, user: session });
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Login failed' });
  }
});

// 3. Auth: Employee Login
router.post('/auth/login-emp', async (req: Request, res: Response): Promise<void> => {
  try {
    const parsed = EmpLoginSchema.parse(req.body);
    const emp = await EmployeeModel.findOne({ email: { $regex: new RegExp(`^${parsed.email}$`, 'i') } });

    if (!emp) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }

    const isMatch = await comparePassword(parsed.password, emp.passwordHash);
    if (!isMatch) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }

    const org = await OrganizationModel.findById(emp.orgId);

    const session = {
      id: emp._id.toString(),
      email: emp.email,
      empId: emp.empId,
      name: `${emp.firstName} ${emp.lastName}`,
      role: 'EMPLOYEE' as const,
      orgId: emp.orgId,
      orgName: org ? org.name : 'Organization',
      departmentName: emp.departmentName,
      designation: emp.designation,
      profilePic: emp.profilePic,
    };

    const token = generateToken(session);
    res.json({ token, user: session });
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Employee login failed' });
  }
});

// Middleware for securing subsequent routes
const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized: No token provided' });
    return;
  }
  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token);
  if (!decoded) {
    res.status(401).json({ error: 'Unauthorized: Invalid token' });
    return;
  }
  (req as any).user = decoded;
  next();
};

router.use(authMiddleware);

// 4. Organization Details
router.get('/org', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const org = await OrganizationModel.findById(orgId);
    if (!org) {
      res.status(404).json({ error: 'Organization not found' });
      return;
    }
    res.json(mapId(org));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/org', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const org = await OrganizationModel.findById(orgId);
    if (!org) {
      res.status(404).json({ error: 'Organization not found' });
      return;
    }
    Object.assign(org, req.body);
    await org.save();
    res.json(mapId(org));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Departments CRUD
router.get('/departments', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const depts = await DepartmentModel.find({ orgId });
    
    const updatedDepts = await Promise.all(depts.map(async (d) => {
      const count = await EmployeeModel.countDocuments({ 
        orgId,
        $or: [{ departmentId: d._id.toString() }, { departmentName: d.name }]
      });
      d.employeeCount = count;
      await d.save();
      return mapId(d);
    }));
    
    res.json(updatedDepts);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/departments', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const parsed = DepartmentSchema.parse(req.body);

    const newDept = new DepartmentModel({
      orgId,
      name: parsed.name,
      code: parsed.code.toUpperCase(),
      description: parsed.description || '',
      headName: parsed.headName || 'Unassigned',
      employeeCount: 0,
    });
    
    await newDept.save();
    res.json(mapId(newDept));
  } catch (err: any) {
    res.status(400).json({ error: err.errors && err.errors.length > 0 ? err.errors[0].message : err.message || 'Invalid data' });
  }
});

router.put('/departments/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const { id } = req.params;
    const dept = await DepartmentModel.findOne({ _id: id, orgId });
    if (!dept) {
      res.status(404).json({ error: 'Department not found' });
      return;
    }
    Object.assign(dept, req.body);
    await dept.save();
    res.json(mapId(dept));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/departments/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const { id } = req.params;
    await DepartmentModel.findOneAndDelete({ _id: id, orgId });
    res.json({ success: true, message: 'Department deleted' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 6. Designations
router.get('/designations', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const desgs = await DesignationModel.find({ orgId });
    res.json(desgs.map(mapId));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/designations', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const parsed = DesignationSchema.parse(req.body);
    const dept = await DepartmentModel.findOne({ _id: parsed.departmentId, orgId });

    const newDesg = new DesignationModel({
      orgId,
      title: parsed.title,
      departmentId: parsed.departmentId,
      departmentName: dept ? dept.name : 'General',
      level: parsed.level || 'Mid',
    });
    
    await newDesg.save();
    res.json(mapId(newDesg));
  } catch (err: any) {
    res.status(400).json({ error: err.errors && err.errors.length > 0 ? err.errors[0].message : err.message || 'Invalid designation data' });
  }
});

router.delete('/designations/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const { id } = req.params;
    await DesignationModel.findOneAndDelete({ _id: id, orgId });
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 7. Employees Management
router.get('/employees', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const emps = await EmployeeModel.find({ orgId });
    res.json(emps.map(mapId));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/employees', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const parsed = AddEmployeeSchema.parse(req.body);

    const existingEmp = await EmployeeModel.findOne({ email: { $regex: new RegExp(`^${parsed.email}$`, 'i') } });
    if (existingEmp) {
      res.status(400).json({ error: 'This email is already in use by another employee account.' });
      return;
    }

    const totalEmps = await EmployeeModel.countDocuments();
    const nextNum = totalEmps + 1;
    const empId = `EMP${String(nextNum).padStart(4, '0')}`;
    const randomPass = `Pass#${Math.floor(1000 + Math.random() * 9000)}`;
    const passwordHash = await hashPassword(randomPass);

    const dept = await DepartmentModel.findOne({ _id: parsed.departmentId, orgId });
    const deptName = dept ? dept.name : 'General';
    const org = await OrganizationModel.findById(orgId);

    const newEmp = new EmployeeModel({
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
      },
    });

    await newEmp.save();

    res.json({
      employee: mapId(newEmp),
      generatedCredentials: {
        empId,
        username: parsed.email,
        password: randomPass,
      },
    });
  } catch (err: any) {
    res.status(400).json({ error: err.errors ? err.errors[0].message : err.message || 'Error adding employee' });
  }
});

router.put('/employees/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const { id } = req.params;
    const emp = await EmployeeModel.findOne({ _id: id, orgId });
    if (!emp) {
      res.status(404).json({ error: 'Employee not found' });
      return;
    }
    Object.assign(emp, req.body);
    await emp.save();
    res.json(mapId(emp));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/employees/:id/reset-password', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const { id } = req.params;
    const emp = await EmployeeModel.findOne({ _id: id, orgId });
    if (!emp) {
      res.status(404).json({ error: 'Employee not found' });
      return;
    }
    const newPassword = `Reset#${Math.floor(1000 + Math.random() * 9000)}`;
    emp.rawInitialPassword = newPassword;
    emp.passwordHash = await hashPassword(newPassword);
    await emp.save();
    res.json({ success: true, empId: emp.empId, newPassword });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 8. Attendance Records & Punch In/Out
router.get('/attendance', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const { empId } = req.query;
    const query = empId ? { empId: empId as string, orgId } : { orgId };
    const records = await AttendanceModel.find(query);
    res.json(records.map(mapId));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/attendance/punch-in', async (req: Request, res: Response): Promise<void> => {
  try {
    const { empId, empName, departmentName } = req.body;
    if (!empId) {
      res.status(400).json({ error: 'Employee ID required' });
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];
    const existing = await AttendanceModel.findOne({ empId, date: todayStr });

    if (existing) {
      res.status(400).json({ error: 'You have already punched in for today!', existingRecord: mapId(existing) });
      return;
    }

    const orgId = (req as any).user.orgId;

    const nowIso = new Date().toISOString();
    const newRecord = new AttendanceModel({
      orgId,
      empId,
      empName: empName || 'Employee',
      departmentName: departmentName || 'General',
      date: todayStr,
      punchIn: nowIso,
      status: 'Working',
    });

    await newRecord.save();

    await EmployeeModel.findOneAndUpdate({ empId }, { status: 'Active' });

    res.json(mapId(newRecord));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/attendance/punch-out', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const { empId } = req.body;
    const todayStr = new Date().toISOString().split('T')[0];
    
    const record = await AttendanceModel.findOne({ empId, date: todayStr, punchOut: null, orgId });
    if (!record) {
      res.status(400).json({ error: 'No active punch-in session found for today' });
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
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 9. Leave Management
router.get('/leaves', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const { empId } = req.query;
    const query = empId ? { empId: empId as string, orgId } : { orgId };
    const leaves = await LeaveModel.find(query);
    res.json(leaves.map(mapId));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/leaves', async (req: Request, res: Response): Promise<void> => {
  try {
    const { empId, empName, departmentName, leaveType, reason, fromDate, toDate, isHalfDay } = req.body;
    LeaveRequestSchema.parse({ leaveType, reason, fromDate, toDate, isHalfDay });

    const totalDays = isHalfDay ? 0.5 : calculateDays(fromDate, toDate);
    const orgId = (req as any).user.orgId;

    const newLeave = new LeaveModel({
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
      appliedOn: new Date().toISOString().split('T')[0],
    });

    await newLeave.save();
    res.json(mapId(newLeave));
  } catch (err: any) {
    res.status(400).json({ error: err.errors ? err.errors[0].message : err.message || 'Invalid leave request' });
  }
});

router.put('/leaves/:id/action', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const { id } = req.params;
    const { status, actionReason } = req.body; // 'Approved' | 'Rejected'
    const leave = await LeaveModel.findOne({ _id: id, orgId });

    if (!leave) {
      res.status(404).json({ error: 'Leave request not found' });
      return;
    }

    leave.status = status;
    if (actionReason) leave.actionReason = actionReason;
    await leave.save();

    if (status === 'Approved') {
      const emp = await (EmployeeModel as any).findOne({ empId: leave.empId });
      if (emp) {
        const typeKey = leave.leaveType.toLowerCase() as 'casual' | 'medical' | 'paid';
        if (emp.leaveBalance[typeKey] !== undefined) {
          emp.leaveBalance[typeKey] = Math.max(0, emp.leaveBalance[typeKey] - leave.totalDays);
        }
        await emp.save();
      }
    }

    res.json(mapId(leave));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 10. Admin Metrics & Today Status
router.get('/admin/metrics', async (req: Request, res: Response): Promise<void> => {
  try {
    const orgId = (req as any).user.orgId;
    const todayStr = new Date().toISOString().split('T')[0];
    
    const [emps, todayAtt, leaves, depts] = await Promise.all([
      EmployeeModel.find({ orgId }),
      AttendanceModel.find({ date: todayStr, orgId }),
      LeaveModel.find({ orgId }),
      DepartmentModel.find({ orgId })
    ]);

    const totalEmployees = emps.length;
    const presentToday = todayAtt.filter((a) => a.status === 'Working' || a.status === 'Completed Shift' || a.status === 'Present').length;
    const onLeave = emps.filter((e) => leaves.some(l => l.empId === e.empId && l.status === 'Approved' && l.fromDate <= todayStr && l.toDate >= todayStr)).length;
    const absentToday = Math.max(0, totalEmployees - presentToday - onLeave);
    const pendingLeaves = leaves.filter((l) => l.status === 'Pending').length;

    const totalWorkedHrs = todayAtt.reduce((sum, a) => sum + (a.workedHours || 0), 0);
    const averageWorkingHours = presentToday > 0 ? parseFloat((totalWorkedHrs / presentToday).toFixed(1)) : 8.0;
    const attendancePercentage = totalEmployees > 0 ? Math.round((presentToday / totalEmployees) * 100) : 100;

    const todayStatusList = emps.map((emp) => {
      const activeLeave = leaves.find(l => l.empId === emp.empId && l.status === 'Approved' && l.fromDate <= todayStr && l.toDate >= todayStr);
      const rec = todayAtt.find((a) => a.empId === emp.empId);
      let status = activeLeave ? 'On Leave' : (rec ? rec.status : 'Absent');
      return {
        empId: emp.empId,
        empName: `${emp.firstName} ${emp.lastName}`,
        departmentName: emp.departmentName,
        designation: emp.designation,
        status,
        punchIn: rec ? rec.punchIn : undefined,
        punchOut: rec ? rec.punchOut : undefined,
        workedHours: rec ? rec.workedHours : 0,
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
        attendancePercentage,
      },
      todayStatusList,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
