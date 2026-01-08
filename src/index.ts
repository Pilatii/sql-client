import { Pool } from "pg"
import { createClient } from "./client/client"
import { User } from "./models/user.model"

export const pool = new Pool({
	host: "localhost",
	port: 5432,
	user: "client",
	password: "client",
	database: "sql-client"
})

const db = createClient(pool, {
	user: User
})

async function teste() {
	const user = await db.user.selectUnique({
		where: {
			id: 1
		}
	})
	console.log(user)

	await db.user.update({
		data: {
			name: "teste atualizado",
		},
		where: {
			id: 1
		}
	})

	const user2 = await db.user.selectUnique({
		where: {
			id: 1
		}
	})
	console.log(user2)
}

teste()

