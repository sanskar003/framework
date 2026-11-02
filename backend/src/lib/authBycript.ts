import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

/**
 * Encrypts a plain-text password using a cryptographic salt.
 */
export const hashPassword = async (password: string): Promise<string> => {
    return await bcrypt.hash(password, SALT_ROUNDS);
};

/**
 * Compares a plain-text password with an encrypted database hash.
 */
export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
    return await bcrypt.compare(password, hash);
};
