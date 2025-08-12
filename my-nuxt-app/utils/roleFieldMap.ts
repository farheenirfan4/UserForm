// utils/roleFieldMap.ts
export const roleFieldMap = {
  admin: ['username', 'email', 'password', 'groupId', 'avatarId', 'deviceId', 'score', 'xp', 'level', 'winRatio', 'isBot'],
  moderator: ['username', 'avatarId', 'groupId'],
  player: ['username', 'deviceId'],
};
