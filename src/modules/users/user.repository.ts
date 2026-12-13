import { pool } from "../../config/database"

export interface User {
    id: number;
    name: string;
    created_at: Date;
}


// Create user
export const createUserRepo = async ( name: string, password: string) => {
    const result = await pool.query(
        `INSERT INTO users (name,password)
        VALUES ($1,$2)
        RETURNING id,name,created_at`,
        [name,password]
    );

    return result.rows[0] as User;
}

// Get all users 
export const getAllUsersRepo = async () => {
    const result = await pool.query(
        `SELECT id, name, created_at
         FROM users
         ORDER BY id DESC`
    );

    return result.rows as User[];
}

// Get user by ID
export const getUserByIdRepo = async (id: number) => {
    const result = await pool.query(
        `SELECT id,name,created_at
        FROM users
        WHERE id = $1`,
        [id]
    )

    return (result.rows[0] as User) || null;
}

// Update user
export const updateUserRepo = async (id: number, name: string) => {
    const result = await pool.query(
        `UPDATE users
        SET name = $1
        WHERE id = $2
        RETURNING id,name,created_at`,
        [name,id]
    );

    return (result.rows[0] as User) || null;
}

// Delete user
export const deleteUserRepo = async (id: number) => {
    const result = await pool.query(
        `DELETE FROM users
        WHERE id = $1
        RETURNING id`,
        [id]
    )

    return result.rowCount != null && result.rowCount > 0;
};

export const getUserByNameRepo = async (name:string) => {
    const result = await pool.query(
        `SELECT id,name,password,created_at
        FROM users
        WHERE name = $1`,
        [name]
    )

    return result.rows[0] || null;
}