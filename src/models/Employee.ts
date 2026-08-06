import mongoose, { Schema, Document } from 'mongoose';

export interface IEmployeeDoc extends Document {
  orgId: string;
  empId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  departmentId: string;
  departmentName: string;
  designation: string;
  joiningDate: string;
  passwordHash: string;
  rawInitialPassword?: string;
  address: string;
  profilePic?: string;
  status: 'Active' | 'Inactive' | 'On Leave';
  leaveBalance: {
    casual: number;
    medical: number;
    paid: number;
  };
  createdAt: Date;
}

const EmployeeSchema = new Schema<IEmployeeDoc>({
  orgId: { type: String, required: true },
  empId: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  departmentId: { type: String, required: true },
  departmentName: { type: String, required: true },
  designation: { type: String, required: true },
  joiningDate: { type: String, required: true },
  passwordHash: { type: String, required: true },
  rawInitialPassword: { type: String },
  address: { type: String, default: '' },
  profilePic: { type: String },
  status: { type: String, enum: ['Active', 'Inactive', 'On Leave'], default: 'Active' },
  leaveBalance: {
    casual: { type: Number, default: 12 },
    medical: { type: Number, default: 10 },
    paid: { type: Number, default: 15 },
  },
  createdAt: { type: Date, default: Date.now },
});

export const EmployeeModel = (mongoose.models.Employee as mongoose.Model<IEmployeeDoc>) || mongoose.model<IEmployeeDoc>('Employee', EmployeeSchema);
