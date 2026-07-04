import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITicket {
  ticketId: string;
  zoneName: string;
  zoneLabel: string;
  zoneColor: string;
  seatNumber: string;
}

export interface IOrderZone {
  zoneId: string;
  zoneName: string;
  zoneLabel: string;
  price: number;
  quantity: number;
}

export interface IOrder extends Document {
  userId: mongoose.Types.ObjectId;
  userName: string;
  userEmail: string;
  eventId: string;
  eventTitle: string;
  eventArtist: string;
  eventDate: string;
  eventTime: string;
  eventVenue: string;
  eventImage: string;
  zones: IOrderZone[];
  total: number;
  status: 'confirmed' | 'cancelled';
  tickets: ITicket[];
  createdAt: Date;
}

const TicketSchema = new Schema<ITicket>({
  ticketId:   { type: String, required: true },
  zoneName:   { type: String, required: true },
  zoneLabel:  { type: String, required: true },
  zoneColor:  { type: String, required: true },
  seatNumber: { type: String, required: true },
}, { _id: false });

const OrderZoneSchema = new Schema<IOrderZone>({
  zoneId:    { type: String, required: true },
  zoneName:  { type: String, required: true },
  zoneLabel: { type: String, required: true },
  price:     { type: Number, required: true },
  quantity:  { type: Number, required: true },
}, { _id: false });

const OrderSchema = new Schema<IOrder>(
  {
    userId:       { type: Schema.Types.ObjectId, ref: 'User', required: true },
    userName:     { type: String, required: true },
    userEmail:    { type: String, required: true },
    eventId:      { type: String, required: true },
    eventTitle:   { type: String, required: true },
    eventArtist:  { type: String, required: true },
    eventDate:    { type: String, required: true },
    eventTime:    { type: String, required: true },
    eventVenue:   { type: String, required: true },
    eventImage:   { type: String, required: true },
    zones:        [OrderZoneSchema],
    total:        { type: Number, required: true },
    status:       { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' },
    tickets:      [TicketSchema],
  },
  { timestamps: true }
);

const Order: Model<IOrder> = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
export default Order;
