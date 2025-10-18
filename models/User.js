import dbUtils from "../utils/db.js";

const TABLE = "users";

export default {
  findOne(options) {
    return dbUtils.findOne(TABLE, options);
  },

  create(data) {
    return dbUtils.create(TABLE, data);
  },
};