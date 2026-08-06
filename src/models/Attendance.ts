import mongoose, { Schema, Document } from 'mongoose';

export interface IAttendanceDoc extends Document {
  orgId: string;
  empId: string;
  empName: string;
  departmentName: string;
  date: string;
  punchIn: string;
  punchOut?: string | null;
  workedHours: number;
  regularHours: number;
  overtime: number;
  status: 'Present' | 'Absent' | 'On Leave' | 'Working' | 'Completed Shift' | 'Late Entry';
}

const AttendanceSchema = new Schema<IAttendanceDoc>({
  orgId: { type: String, required: true },
  empId: { type: String, required: true },
  empName: { type: String, required: true },
  departmentName: { type: String, required: true },
  date: { type: String, required: true },
  punchIn: { type: String, required: true },
  punchOut: { type: String, default: null },
  workedHours: { type: Number, default: 0 },
  regularHours: { type: Number, default: 0 },
  overtime: { type: Number, default: 0 },
  status: { type: String, enum: ['Present', 'Absent', 'On Leave', 'Working', 'Completed Shift', 'Late Entry'], required: true },
});

export const AttendanceModel = (mongoose.models.Attendance as mongoose.Model<IAttendanceDoc>) || mongoose.model<IAttendanceDoc>('Attendance', AttendanceSchema);
