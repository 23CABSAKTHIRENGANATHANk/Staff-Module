// Time tracking utility functions
export const calculateTimePeriods = (totalHours, lastUpdate) => {
  const now = new Date();
  const lastUpdateDate = new Date(lastUpdate);
  const isToday = lastUpdateDate.toDateString() === now.toDateString();
  const isThisWeek = Math.abs(now - lastUpdateDate) < 7 * 24 * 60 * 60 * 1000;
  const isThisMonth = now.getMonth() === lastUpdateDate.getMonth() && 
                     now.getFullYear() === lastUpdateDate.getFullYear();

  return {
    daily: isToday ? totalHours : 0,
    weekly: isThisWeek ? totalHours : 0,
    monthly: isThisMonth ? totalHours : 0
  };
};

export const validateMaintenanceSchedule = (hours, nextMaintenance) => {
  const hoursUntilMaintenance = nextMaintenance - hours;
  return {
    requiresMaintenance: hoursUntilMaintenance <= 0,
    warningThreshold: hoursUntilMaintenance <= 50,
    hoursRemaining: hoursUntilMaintenance
  };
};

export const autoDistributeHours = (addedHours, currentStats) => {
  // Distributes hours across time periods with weights
  return {
    daily: Math.min(24, currentStats.daily + (addedHours * 0.4)),
    weekly: Math.min(168, currentStats.weekly + (addedHours * 0.7)),
    monthly: currentStats.monthly + addedHours
  };
};

export const formatTimeHistory = (timeEntries) => {
  return timeEntries.map(entry => ({
    ...entry,
    formattedDate: new Date(entry.timestamp).toLocaleString(),
    duration: `${Math.floor(entry.hours)}h ${Math.round((entry.hours % 1) * 60)}m`
  }));
};