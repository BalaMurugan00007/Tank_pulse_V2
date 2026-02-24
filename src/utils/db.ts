import SQLite from 'react-native-sqlite-storage';

// Enable promise-based API
SQLite.enablePromise(true);

const DB_NAME = 'tankpulse_user.db';

export const getDBConnection = async () => {
    return SQLite.openDatabase({ name: DB_NAME, location: 'default' });
};

export const createTables = async (db: any) => {
    const query = `
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      first_name TEXT,
      last_name TEXT,
      photo_url TEXT
    );
  `;
    await db.executeSql(query);
};

export const saveUserToDB = async (db: any, user: any) => {
    const insertQuery = `
    INSERT OR REPLACE INTO users (email, first_name, last_name, photo_url)
    VALUES ('${user.email}', '${user.firstName}', '${user.lastName}', '${user.photoUrl || ''}')
  `;
    return db.executeSql(insertQuery);
};

export const getUserFromDB = async (db: any, email: string) => {
    const query = `SELECT * FROM users WHERE email = '${email}' LIMIT 1`;
    const results = await db.executeSql(query);
    if (results[0].rows.length > 0) {
        return results[0].rows.item(0);
    }
    return null;
};

export const clearUsers = async (db: any) => {
    const query = `DELETE FROM users`;
    return db.executeSql(query);
};
