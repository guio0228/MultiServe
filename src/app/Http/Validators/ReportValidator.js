import Joi from "joi";
import config from "config";

const postExportUnusedChipExcelSchema = Joi.object({
  server: Joi.array()
    .items(Joi.string().valid(...config.get("website.unusedChip"), "test"))
    .required(),
  currency: Joi.string().valid("PHP", "USD", "JPY"),
});

export default {
  postExportUnusedChipExcelSchema,
};
