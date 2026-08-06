import mongoose, { Schema, Document } from 'mongoose';

export interface IDesignationDoc extends Document {
  orgId: string;
  title: string;
  departmentId: string;
  departmentName: string;
  level?: string;
}

const DesignationSchema = new Schema<IDesignationDoc>({
  orgId: { type: String, required: true },
  title: { type: String, required: true },
  departmentId: { type: String, required: true },
  departmentName: { type: String, required: true },
  level: { type: String },
});

export const DesignationModel = (mongoose.models.Designation as mongoose.Model<IDesignationDoc>) || mongoose.model<IDesignationDoc>('Designation', DesignationSchema);
