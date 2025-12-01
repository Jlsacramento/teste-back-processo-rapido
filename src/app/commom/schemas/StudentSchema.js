import { z } from "zod";

export const createStudentSchema = z.object({
  nome: z.string({ required_error: "O nome do aluno é obrigatório." }),
  email: z.email("E-mail do aluno é inválido."),
  dataNascimento: z.coerce.date({
    required_error: "Data de nascimento do aluno é obrigatória.",
  }),
  matricula: z.string({ required_error: "Matrícula do aluno é obrigatória." }),
});
