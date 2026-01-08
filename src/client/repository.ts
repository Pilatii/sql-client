import { Pool } from "pg";
import { ColumnMetadata } from "../core/types";
import { buildWhere, Where } from "../sql/where";
import { buildUpdate, UpdateData } from "../sql/update";
import { buildSelect } from "../sql/select";
import { buildDelete } from "../sql/delete";
import { buildCreate, CreateData } from "../sql/create";
import { InferType } from "../core/schema";

export class Repository<TColumns extends Record<string, ColumnMetadata>> {
	constructor(
		private readonly table: string,
		private readonly pool: Pool
	) { }

	async create(params: {
		data: CreateData<TColumns>

	}) {
		const update = buildCreate(this.table, params.data)

		const sql = update.sql
		console.log(sql)

		await this.pool.query(sql, update.values)
	}

	async deleteUnique(params: {
		where: Where<TColumns>

	}) {
		const where = buildWhere(params.where)
		const deleteUnique = buildDelete(this.table, where.sql)
		const values = where.values

		const sql = deleteUnique.sql

		return await this.pool.query(sql, values)
	}

	async selectUnique(params: {
		where: Where<TColumns>

	}): Promise<InferType<TColumns> | null> {
		const where = buildWhere(params.where)
		const selectUnique = buildSelect(this.table, where.sql)
		const values = where.values

		const sql = selectUnique.sql
		const result = await this.pool.query(sql, values)

		return result.rows[0] ?? null as InferType<TColumns> | null
	}

	async update(params: {
		where: Where<TColumns>,
		data: UpdateData<TColumns>

	}) {
		const update = buildUpdate(this.table, params.data)
		const where = buildWhere(params.where, update.values.length)

		const sql = `${update.sql} ${where.sql}`
		const values = [...update.values, ...where.values]

		await this.pool.query(sql, values)
	}
}