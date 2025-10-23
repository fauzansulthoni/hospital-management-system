export const RoleArray = [
  "admin",
  "doctor",
  "patient",
  "pharmacist",
  "receptionist",
];

export const Role = {
  ADMIN: "admin",
  DOCTOR: "doctor",
  PATIENT: "patient",
  PHARMCHIST: "pharmacist",
  RECEPTIONIST: "receptionist",
};

export const rolePermissions = {
  [Role.ADMIN]: ["admin"],
  [Role.DOCTOR]: ["doctor"],
  [Role.PATIENT]: ["patient"],
  [Role.PHARMCHIST]: ["pharmacist"],
  [Role.RECEPTIONIST]: ["receptionist"],
};
