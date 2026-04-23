exports.getUserType = (role) => {
  const map = {
    superadmin: 1,
    admin: 2,
    tp: 3,
    tc: 4,
    trainer: 5,
    student: 6,
    emp: 7,
  };

  return map[role] || 6; // default = student
};