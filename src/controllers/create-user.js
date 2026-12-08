import { CreateUserUseCase } from '../use-cases/create-user.js';
import validator from 'validator';
import { badRequest, serverError, created } from './helpers.js';

export class CreateUserController {
    async execute(httpRequest) {
        const params = httpRequest.body;
        try {
            // validar a requisição (campos obrigatórios, tamanho de senha e e-mail)
            const requiredFields = [
                'firstName',
                'lastName',
                'email',
                'password',
            ];
            for (const field of requiredFields) {
                if (!params[field] || params[field].trim().length == 0) {
                    return badRequest({ message: `Missing param: ${field}` });
                }
            }
            // validar tamanho da senha
            const passwordIsValid = params.password.length < 6;
            if (passwordIsValid) {
                return badRequest({
                    message: 'Password must be at least 6 characters long!',
                });
            }
            // validar formato do e-mail
            const emailIsValid = validator.isEmail(params.email);
            if (!emailIsValid) {
                return badRequest({
                    message:
                        'Invalid email. Please provide a valid email address.',
                });
            }
            // chamar o caso de uso para criar o usuário
            const createUserUseCase = new CreateUserUseCase();
            const createdUser = await createUserUseCase.execute(params);
            // retornar a resposta adequada (status code)
            return created(createdUser);
        } catch (error) {
            console.error(error);
            return serverError();
        }
    }
}
