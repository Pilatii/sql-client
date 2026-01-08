import { ColumnMetadata } from "./types"

export type ModelDefinition<TColumns extends Record<string, ColumnMetadata>> = {
	table: string,
	columns: TColumns
}

export function defineModel<TColumns extends Record<string, { build(): ColumnMetadata }>>(def: { table: string, columns: TColumns }): ModelDefinition<{ [K in keyof TColumns]: ReturnType<TColumns[K]["build"]> }> {
	const columns = Object.fromEntries(
		Object.entries(def.columns).map(([key, builder]) => [
			key,
			builder.build()
		])
	) as { [K in keyof TColumns]: ReturnType<TColumns[K]["build"]> }

	return {
		table: def.table,
		columns
	}
}