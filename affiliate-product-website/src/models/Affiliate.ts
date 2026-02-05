import mongoose, { Document, Schema } from 'mongoose';

export interface IAffiliate extends Document {
  name: string;
  link: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

const AffiliateSchema: Schema = new Schema({
  name: { type: String, required: true },
  link: { type: String, required: true },
  description: { type: String, required: true },
}, {
  timestamps: true,
});

const Affiliate = mongoose.model<IAffiliate>('Affiliate', AffiliateSchema);

export default Affiliate;