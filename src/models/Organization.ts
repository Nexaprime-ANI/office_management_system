import mongoose, { Schema, Document } from 'mongoose';

export interface IOrganizationDoc extends Document {
  name: string;
  email: string;
  passwordHash: string;
  phone: string;
  address: string;
  logo?: string;
  workingHours: number;
  totalPaidLeaves: number;
  totalCasualLeaves: number;
  totalMedicalLeaves: number;
  createdAt: Date;
}

const OrganizationSchema = new Schema<IOrganizationDoc>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  logo: { type: String },
  workingHours: { type: Number, required: true, default: 8 },
  totalPaidLeaves: { type: Number, required: true, default: 15 },
  totalCasualLeaves: { type: Number, required: true, default: 12 },
  totalMedicalLeaves: { type: Number, required: true, default: 10 },
  createdAt: { type: Date, default: Date.now },
});

export const OrganizationModel = (mongoose.models.Organization as mongoose.Model<IOrganizationDoc>) || mongoose.model<IOrganizationDoc>('Organization', OrganizationSchema);
