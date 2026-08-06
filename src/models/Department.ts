import mongoose, { Schema, Document } from 'mongoose';

export interface IDepartmentDoc extends Document {
  orgId: string;
  name: string;
  code: string;
  description?: string;
  headName?: string;
  employeeCount: number;
  createdAt: Date;
}

const DepartmentSchema = new Schema<IDepartmentDoc>({
  orgId: { type: String, required: true },
  name: { type: String, required: true },
  code: { type: String, required: true },
  description: { type: String },
  headName: { type: String },
  employeeCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export const DepartmentModel = (mongoose.models.Department as mongoose.Model<IDepartmentDoc>) || mongoose.model<IDepartmentDoc>('Department', DepartmentSchema);
