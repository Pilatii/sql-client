import { ColumnMetadata } from "../core/types";
import { InferSelect } from "../core/schema";

export type Where<TColumns extends Record<string, ColumnMetadata<any>>> = Partial<InferSelect<TColumns>>

export function buildWhere<TColumns extends Record<string, ColumnMetadata>>(where: Where<TColumns>, conditionsOffset: number = 0) {
	const keys = Object.keys(where)

	if (keys.length === 0) {
		throw new Error("WHERE clause cannot be empty")
	}

	const conditions = keys.map((key, index) => {
		return `${key} = $${index + 1 + conditionsOffset}`
	})

	const values = Object.values(where)

	return {
		sql: `WHERE ${conditions.join(" AND ")}`,
		values
	}
}