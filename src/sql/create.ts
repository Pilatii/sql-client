import { InferInsert } from "../core/schema";
import { ColumnMetadata } from "../core/types";

type OptionalNullables<T extends Record<PropertyKey, unknown>> = {
	[K in keyof T as null extends T[K] ? K : never]?: T[K]
} & {
	[K in keyof T as null extends T[K] ? never : K]: T[K]
}

export type CreateData<TColumns extends Record<string, ColumnMetadata>> = OptionalNullables<InferInsert<TColumns>>

export function buildCreate<TColumns extends Record<string, ColumnMetadata>>(table: string, data: CreateData<TColumns>) {
	const keys = Object.keys(data)

	if (keys.length === 0) {
		throw new Error("CREATE data cannot be empty")
	}

	const columns = keys.join(", ")
	const placeholders = keys.map((_, i) => `$${i + 1}`).join(", ")
	const values = Object.values(data)

	return {
		sql: `INSERT INTO ${table} (${columns}) VALUES (${placeholders})`,
		values
	}
}