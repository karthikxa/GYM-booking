
export interface Equipment {
  id: string;
  name: string;
  category: 'Cardio' | 'Strength' | 'Free Weights';
  imageUrl: string;
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  imageUrl: string;
  availableSlots: string[];
}

export interface GymClass {
  id: string;
  name: string;
  instructor: string;
  time: string;
  capacity: number;
  bookedCount: number;
  category: string;
  intensity: 'Low' | 'Medium' | 'High';
  imageUrl: string;
}

export interface Member {
  name: string;
  id: string;
  type: 'Basic' | 'Premium';
  status: 'Active' | 'Inactive';
  renewalDate: string;
}

export interface ActiveBooking {
  id: string;
  type: 'EQUIPMENT' | 'TRAINER' | 'CLASS';
  name: string;
  time: string;
}

export type ViewType = 'HOME' | 'EQUIPMENT_BOOKING' | 'TRAINER_BOOKING' | 'CLASS_BOOKING' | 'ALL_SESSIONS';
