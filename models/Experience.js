import dbUtils from "../utils/db.js";

const TABLE = "experiences";

export default {
  findAll(options) {
    return dbUtils.findAll(TABLE, options);
  },

  findByPk(id) {
    return dbUtils.findByPk(TABLE, id);
  },

  create(data) {
    return dbUtils.create(TABLE, data);
  },

  destroy(options) {
    return dbUtils.destroy(TABLE, options);
  },
};