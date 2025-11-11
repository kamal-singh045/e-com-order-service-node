import { NextFunction, Request, Response } from 'express';
import * as yup from 'yup';

interface ValidationSchemas {
  body?: yup.AnySchema;
  query?: yup.AnySchema;
  params?: yup.AnySchema;
  headers?: yup.AnySchema;
}

export function ValidateRequest(schemas: ValidationSchemas) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const validationPromises = Object.entries(schemas).map(async ([key, schema]) => {
        if (schema) {
          const dataToValidate = req[key as keyof Request] || {};
          await schema.validate(dataToValidate, {
            abortEarly: false,
            stripUnknown: true
          });
        }
        return null;
      });

      await Promise.all(validationPromises);
      next();
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const errors = error.inner.reduce((acc: any, err) => {
          const path = err.path || 'unknown';
          acc[path] = err.message;
          return acc;
        }, {});
        return res.status(400).json({ success: false, message: 'Validation Error', errors });
      }
      next(error);
    }
  };
}
