// Funções auxiliares para validação de dados de entrada, como e-mail e senha.
// badRequest retorna um erro de requisição com status code 400
export const badRequest = (body) => {
    return {
        statusCode: 400,
        body,
    };
};

// Função para retornar a crição de um usuário com status code 201
export const created = (body) => {
    return {
        statusCode: 201,
        body,
    };
};

// Função para retornar erro de servidor com status code 500
export const serverError = () => {
    return {
        statusCode: 500,
        body: { message: 'Internal server error!' },
    };
};
