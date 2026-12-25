export function getUserDisplayName(user) {
  if (!user) return "User";
  if (user.firstname && user.lastname) return `${user.firstname} ${user.lastname}`;
  if (user.username) return user.username;
  return user.email || "User";
}
