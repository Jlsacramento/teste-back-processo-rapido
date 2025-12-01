import { createStudentSchema } from "../commom/schemas/StudentSchema.js";
import { HttpCode } from "../commom/utils/Constants.js";
import StudentFacade from "../facades/StudentFacade.js"

const StudentController = {
  async index(req, res) {
    try {
      const result = await StudentFacade.index();
      
      return res.status(HttpCode.OK).json({status: "success", data: result});
    } catch (error) {
      return res.status(HttpCode.BAD_REQUEST).json({
        status: "error",
        message: error.message,
      });
    }
  },

  async create(req, res) {
    try {
      const validatedData = createStudentSchema.parse(req.body);

      const result = await StudentFacade.create(validatedData)

      return res.status(HttpCode.CREATED).json({ status: "success", data: result });
    } catch (error) {
      return res.status(HttpCode.BAD_REQUEST).json({
        status: "error",
        message: error.message,
      });
    }
  },
};

export default StudentController;
