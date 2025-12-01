import { database } from "../../database/database.js";

const StudentRepository = {
  async index() {
    const students = await database.student.findMany();

    return students;
  },

  async create(data) {
    const student = await database.student.create({ data });

    return student;
  },

  async findByEmail(email) {
    const student = await database.student.findUnique({
      where: {
        email,
      },
    });

    return student;
  },

  async findByMatricula(matricula) {
    const student = await database.student.findUnique({
      where: {
        matricula,
      },
    });

    return student;
  },
};

export default StudentRepository;
