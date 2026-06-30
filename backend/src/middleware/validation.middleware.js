export const validationMiddleware = (zodSchema) => {
  return (req, res, next) => {
    const body = req.body;

    const safeBody = zodSchema.safeParse(body);

    if (safeBody.error) {
      return res.status(400).json({ message: safeBody.error.flatten() });
    }

    next();
  };
};