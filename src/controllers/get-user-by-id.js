import { GetUserByIdUseCase } from '../use-cases/get-user-by-id.js';
import { badRequest, serverError, success } from './helpers.js';
import validator from 'validator';

export class GetUserByIdController {
    async execute(httpRequest) {
        try {
            const isIDValid = validator.isUUID(httpRequest.params.userId);
            if (!isIDValid) {
                return badRequest({
                    message: 'The provided user ID is invalid',
                });
            }
            const getUserByIdUseCase = new GetUserByIdUseCase();
            const user = await getUserByIdUseCase.execute(
                httpRequest.params.userId,
            );
            return success(user);
        } catch (error) {
            console.error(error);
            return serverError();
        }
    }
}
