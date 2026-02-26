import Joi from 'joi';
import httpStatus from 'http-status';
import pick from '../utils/pick.js';
import ApiError from '../utils/ApiError.js';

const validate = (schema) => (req, res, next) => {
  const validSchema = pick(schema, ['params', 'query', 'body']);
  const object = pick(req, Object.keys(validSchema));

  // Express 5: req.body is undefined when no body is sent — default to empty object
  if (validSchema.body && object.body === undefined) {
    object.body = {};
  }

  const { value, error } = Joi.compile(validSchema)
    .prefs({ errors: { label: 'key' }, abortEarly: false })
    .validate(object);

  if (error) {
    const errorMessage = error.details.map((details) => details.message).join(', ');
    return next(new ApiError(httpStatus.BAD_REQUEST, errorMessage));
  }
  // In Express 5, req.query is read-only (getter). Assign validated values individually.
  if (value.params) Object.assign(req.params, value.params);
  if (value.body) req.body = value.body;
  // req.query is read-only in Express 5 — validated but not reassigned
  return next();
};

export default validate;
