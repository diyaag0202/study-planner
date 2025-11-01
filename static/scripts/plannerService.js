function generateSchedule(subjects, hoursPerDay) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const totalPriority = subjects.reduce((sum, s) => sum + s.priority, 0);
  const schedule = {};

  days.forEach(day => {
    schedule[day] = [];
    subjects.forEach(subject => {
      const share = (subject.priority / totalPriority) * hoursPerDay;
      if (share > 0.25) {
        schedule[day].push({
          subject: subject.name,
          hours: share.toFixed(1)
        });
      }
    });
  });

  return schedule;
}
