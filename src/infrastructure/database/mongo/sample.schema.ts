import { Schema } from 'mongoose';

// Reference only. This model is not registered with the connection.
export const sampleSchema = new Schema({ name: String });
sampleSchema.path('name').required(true);
