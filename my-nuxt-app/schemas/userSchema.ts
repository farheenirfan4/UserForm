import Ajv from "ajv";
import addFormats from 'ajv-formats'
import ajvErrors from "ajv-errors";

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);
ajvErrors(ajv);

export const userSchema = {
  type: "object",
  properties: {
    username: {
      type: "string",
      minLength: 3,
      maxLength: 30,
      errorMessage: {
        type: "Username must be a string",
        minLength: "Username must be at least 3 characters long",
        maxLength: "Username must not exceed 30 characters",
      },
    },
    avatarId: {
      type: "number",
      minimum: 1,
      maximum: 10,
      errorMessage:{
         type : "Avatar ID must be a number",
         minimum: "AvatarId should be positive",
         maximum: "AvatarId should be less than 10",
      }
    },
    groupId: {
      type: "string",
      minLength: 1,
      maxLength: 5,
      errorMessage: {
        type: "Group Id must be a string",
        minLength: "Group Id must be at least 1 character long",
        maxLength: "Group Id must not exceed 5 characters",
      },
    },
    email: {
      type: "string",
      format: "email",
      errorMessage: {
        format: "Email must be valid",
        type: "Email must be a string",
      },
    },
    password: {
      type: "string",
      minLength: 6,
      errorMessage: {
        minLength: "Password must be at least 6 characters",
      },
    },
    deviceId: {
      type: "string",
      errorMessage: "Device ID is required",
    },
    score: {
      type: "integer",
      minimum : 1,
      errorMessage: {
        type: "Score must be a number",
        minimum: "Score should be a positive number"
      },
    },
    xp: {
      type: "integer",
      minimum: 1,
      errorMessage: {
        minimum: "XP must be a positive number",
      },
    },
    level: {
      type: "integer",
      minimum: 1,
      errorMessage: {
        minimum: "Level must be a positive number",
      },
    },
    isBot: {
      type: "boolean",
      errorMessage: "Is Bot must be true or false",
    },
    winRatio: {
      type: "number",
     minimum: 1,
      errorMessage: {
        minimum: "Win ratio must be a positive number",
      },
    },
  },
  required: [
    "username",
    "avatarId",
    "groupId",
    "email",
    "password",
    "deviceId",
    "score",
    "xp",
    "level",
    "isBot",
    "winRatio",
  ],
  additionalProperties: false,
  errorMessage: {
    required: {
      username: "Username is required",
      avatarId: "Avatar ID is required",
      groupId: "Group ID is required",
      email: "Email is required",
      password: "Password is required",
      deviceId: "Device ID is required",
      score: "Score is required",
      xp: "XP is required",
      level: "Level is required",
      isBot: "Is Bot is required",
      winRatio: "Win Ratio is required",
    },
    _: "Invalid user data",
  },
};


export const validateUser = ajv.compile(userSchema);
