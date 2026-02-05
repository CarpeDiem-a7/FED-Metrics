import mongoose, { Document, Schema } from 'mongoose';

export interface ICommission extends Document {
  affiliateId: string;
  productId: string;
  amount: number;
  date: Date;
}

const commissionSchema: Schema = new Schema({
  affiliateId: { type: String, required: true },
  productId: { type: String, required: true },
  amount: { type: Number, required: true },
  date: { type: Date, default: Date.now },
});

const Commission = mongoose.model<ICommission>('Commission', commissionSchema);

export default Commission;