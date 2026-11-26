import * as z from "zod";

const validate = (schema) => (req, res, next) => {
  if (!req.body) return res.status(400).json({ message: "Invalid input data" });
  try {
    schema.safeParse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      const formattedError = z.flattenError(error);
      return res.status(400).json(formattedError);
    }
    res.status(400).json({ message: error.message });
  }
};

export default validate;
