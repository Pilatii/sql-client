import { InferInsert } from "../core/schema";
import { ColumnMetadata } from "../core/types";

export type UpdateData<TColumns extends Record<string, ColumnMetadata>> = Partial<InferInsert<TColumns>>

export function buildUpdate<TColumns extends Record<string, ColumnMetadata>>(table: string, data: UpdateData<TColumns>) {
	const keys = Object.keys(data)

	if (keys.length === 0) {
		throw new Error("UPDATE data cannot be empty")
	}

	const setClauses = keys.map((key, index) => {
		return `${key} = $${index + 1}`
	})

	const values = Object.values(data)

	return {
		sql: `UPDATE ${table} SET ${setClauses.join(", ")}`,
		values
	}
}