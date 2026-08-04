// DTO puro, clasico
export class SessionDataDTO {
    constructor(user) {
        return {
            email: user.email,
            role: user.role,
            first_name: user.first_name,
            last_name: user.last_name
        }
    }
}

export class NormalizeUserFieldsDTO {
    constructor(user) {
        return {
            email: this.user.correo,
            role: this.user.rol,
            first_name: this.user.nombre,
            last_name: this.user.apelido,
            password: this.user.contraseña
        }
    }
}

// // Mapper
// export class UserDTO {

//     constructor(user) {
//         this.user = user;
//     }
//     sessionData() {
//         return {
//             email: this.user.email,
//             role: this.user.role,
//             first_name: this.user.first_name,
//             last_name: this.user.last_name
//         }
//     }

//     normalizeFields() {
//         return {
//             email: this.user.correo,
//             role: this.user.rol,
//             first_name: this.user.nombre,
//             last_name: this.user.apelido,
//             password: this.user.contraseña
//         }
//     }
// }