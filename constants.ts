
import { Equipment, Trainer, GymClass, Member } from './types';

export const MOCK_EQUIPMENT: Equipment[] = [
  { id: 't1', name: 'Treadmill 1', category: 'Cardio', imageUrl: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&q=80&w=800' },
  { id: 't2', name: 'Treadmill 2', category: 'Cardio', imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800' },
  { id: 'sr1', name: 'Power Rack', category: 'Strength', imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800' },
  { id: 'bp1', name: 'Bench Press', category: 'Strength', imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800' },
  { id: 'lp1', name: 'Leg Press', category: 'Strength', imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=800' },
  { id: 'sk1', name: 'Lat Press', category: 'Strength', imageUrl: 'https://images.unsplash.com/photo-1623915734125-ed2f1cd23baf?auto=format&fit=crop&q=80&w=800' },
];

export const MOCK_TRAINERS: Trainer[] = [
  { id: 'tr1', name: 'Arul Selvan', specialty: 'Hypertrophy & Strength', imageUrl: 'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?auto=format&fit=crop&q=80&w=800', availableSlots: ['07:00 AM', '09:00 AM', '05:00 PM'] },
  { id: 'tr2', name: 'Priya Mani', specialty: 'HIIT & Mobility', imageUrl: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=400', availableSlots: ['08:00 AM', '11:00 AM', '06:00 PM'] },
  { id: 'tr3', name: 'Vijay Sethu', specialty: 'Bodyweight Mastery', imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400', availableSlots: ['06:00 AM', '04:00 PM', '07:00 PM'] },
];

export const MOCK_CLASSES: GymClass[] = [
  { id: 'c1', name: 'HIIT Session', instructor: 'Priya Mani', time: '07:30 AM', capacity: 20, bookedCount: 18, category: 'Cardio', intensity: 'High', imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800' },
  { id: 'c2', name: 'Yoga Session', instructor: 'Meenakshi', time: '10:00 AM', capacity: 15, bookedCount: 5, category: 'Wellness', intensity: 'Medium', imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800' },
  { id: 'c3', name: 'Zumba Session', instructor: 'Vijay Sethu', time: '06:00 PM', capacity: 25, bookedCount: 25, category: 'Hybrid', intensity: 'High', imageUrl: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&q=80&w=800' },
];

export const DEMO_MEMBER: Member = {
  name: 'Raja',
  id: 'ZDZ-88219-ELITE',
  type: 'Premium',
  status: 'Active',
  renewalDate: 'Dec 15, 2025',
};

export const TIME_SLOTS = [
  '06:00 AM', '06:30 AM', '07:00 AM', '07:30 AM', '08:00 AM', '08:30 AM',
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM'
];
