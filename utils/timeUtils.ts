
export const parseTimeToMinutes = (timeStr: string): number => {
  // Format: "HH:MM AM/PM"
  const [time, modifier] = timeStr.split(' ');
  let [hours, minutes] = time.split(':').map(Number);
  
  if (modifier === 'PM' && hours < 12) hours += 12;
  if (modifier === 'AM' && hours === 12) hours = 0;
  
  return hours * 60 + minutes;
};

export const isPastSlot = (timeStr: string): boolean => {
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const slotMins = parseTimeToMinutes(timeStr);
  return slotMins < nowMins;
};

export const isCurrentSlot = (timeStr: string): boolean => {
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const slotMins = parseTimeToMinutes(timeStr);
  // Current slot is within the 30 min window
  return nowMins >= slotMins && nowMins < slotMins + 30;
};

export const getNextAvailableSlotIdx = (slots: string[], bookedKeys: Set<string>, id: string): number => {
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  
  return slots.findIndex(slot => {
    const slotMins = parseTimeToMinutes(slot);
    return slotMins >= nowMins && !bookedKeys.has(`${id}-${slot}`);
  });
};
