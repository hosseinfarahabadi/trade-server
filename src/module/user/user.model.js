import { model, Schema } from "mongoose";
import mongooseHidden from "mongoose-hidden";

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
    uinique: true,
  },
  password: {
    type: String,
    required: true,
    hide: true,
  },
  accessToken: {
    type: String,
    required: false,
    hide: true,
  },
  role: {
    type: String,
    required: false,
    default: "user",
    enums: ["user", "admin"],
  },
});

userSchema.plugin(mongooseHidden()); // پلاگین فعال میشه

const UserModel = model("user", userSchema);

export default UserModel;
