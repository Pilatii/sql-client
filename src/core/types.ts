export type ColumnType = "int" | "string" | "boolean"

export type ColumnMetadata<T extends ColumnType = ColumnType> = {
	type: T,
	primary?: boolean,
	unique?: boolean,
	nullable?: boolean,
	autoIncrement?: boolean
}