import StudentRepository from "../repositories/StudentRepository.js";

const StudentFacade = {
  async index() {
    const result = await StudentRepository.index();

    return result;
  },

  async create(data) {    
    const emailExists = await StudentRepository.findByEmail(data.email);

    if (emailExists) {
      throw new Error("Já existe um estudante com esse e-mail no sistema.");
    }

    const matriculaExists = await StudentRepository.findByMatricula(
      data.matricula
    );

    if (matriculaExists) {
      throw new Error("Já existe um estudante com essa matricula no sistema.");
    }

    const result = await StudentRepository.create(data);
    
    return result;
  },
};

export default StudentFacade;
