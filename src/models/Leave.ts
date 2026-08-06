import mongoose, { Schema, Document } from 'mongoose';

export interface ILeaveDoc extends Document {
  orgId: string;
  empId: string;
  empName: string;
  departmentName: string;
  leaveType: 'Casual' | 'Medical' | 'Paid';
  reason: string;
  fromDate: string;
  toDate: string;
  totalDays: number;
  isHalfDay?: boolean;
  status: 'Pending' | 'Approved' | 'Rejected';
  appliedOn: string;
  actionReason?: string;
}

const LeaveSchema = new Schema<ILeaveDoc>({
  orgId: { type: String, required: true },
  empId: { type: String, required: true },
  empName: { type: String, required: true },
  departmentName: { type: String, required: true },
  leaveType: { type: String, enum: ['Casual', 'Medical', 'Paid'], required: true },
  reason: { type: String, required: true },
  fromDate: { type: String, required: true },
  toDate: { type: String, required: true },
  totalDays: { type: Number, required: true },
  isHalfDay: { type: Boolean, default: false },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  appliedOn: { type: String, required: true },
  actionReason: { type: String },
});

export const LeaveModel = (mongoose.models.Leave as mongoose.Model<ILeaveDoc>) || mongoose.model<ILeaveDoc>('Leave', LeaveSchema);
